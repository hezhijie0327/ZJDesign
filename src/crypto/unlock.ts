// Browser-side unlocking of sealed content: Argon2id-derived key + WebCrypto
// AES-256-GCM decryption, with every parameter taken from the envelope.
//
// Security boundary: plaintext and the derived key live only in session
// memory (a Map; CryptoKey is non-extractable) — they survive in-SPA
// client-side navigation and are lost on refresh; only ciphertext is ever
// persisted. The password is never cached, never put in URLs, never placed
// in any storage. Images are displayed via blob URLs (valid within the
// same-origin session, matching the page lifetime).
//
// The key derivation is cached per envelope salt: sibling envelopes sealed
// with the same key material (a resume's two languages) share a salt, so the
// second unlock reuses the key already derived in this session — no password,
// no second derivation.

import type { LockedEnvelope, UnlockedBundle } from "./types.ts";

/** Wrong password (GCM authentication failure). Callers render the error
 *  state from this and do not distinguish other decryption failures —
 *  corrupted ciphertext and a wrong password are the same thing to the user:
 *  the content is unrecoverable. */
export class UnlockError extends Error {
  constructor() {
    super("unlock failed");
    this.name = "UnlockError";
  }
}

/** Derived keys by envelope salt. Module-scoped and always empty on first
 *  load (including refresh), so the hydration initial render matches SSR. */
const keysBySalt = new Map<string, CryptoKey>();

function bytesFromBase64(value: string): Uint8Array<ArrayBuffer> {
  const raw = atob(value);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) {
    bytes[i] = raw.charCodeAt(i);
  }
  return bytes;
}

/** Verify the password and decrypt the envelope's ciphertext into the
 *  bundle JSON.  GCM authentication failure throws UnlockError.  The
 *  derived key is cached per salt (kept only after a successful tag
 *  verification, so a wrong passphrase never pins an unusable key). */
export async function decryptEnvelope(locked: LockedEnvelope, password: string): Promise<UnlockedBundle> {
  // Envelope format version: fail closed on anything this build didn't
  // produce (stale cached bundles outliving a format change must never
  // decrypt)
  if (locked.v !== 1) {
    throw new UnlockError();
  }
  let key = keysBySalt.get(locked.salt);
  const derived = key === undefined;
  if (key === undefined) {
    if (password === "") {
      throw new UnlockError();
    }
    const { argon2id } = await import("hash-wasm");
    const keyBits = new Uint8Array(
      await argon2id({
        password,
        salt: bytesFromBase64(locked.salt),
        iterations: locked.t,
        parallelism: locked.p,
        memorySize: locked.m,
        hashLength: locked.len,
        outputType: "binary",
      }),
    );
    // BufferSource narrowing for importKey
    key = await crypto.subtle.importKey("raw", keyBits, "AES-GCM", false, ["decrypt"]);
  }
  let plain: ArrayBuffer;
  try {
    plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: bytesFromBase64(locked.iv) },
      key,
      bytesFromBase64(locked.ciphertext),
    );
  } catch {
    // Tag verification failure = wrong password (ciphertext comes from build
    // time; corruption could only happen in transit, by which point payload
    // parsing would already have failed); do not leak the specific failure
    // reason outward
    throw new UnlockError();
  }
  // GCM authentication passed: only now is the key worth keeping, so a wrong
  // passphrase never pins an unusable key to the salt
  if (derived) {
    keysBySalt.set(locked.salt, key);
  }
  return JSON.parse(new TextDecoder().decode(plain)) as UnlockedBundle;
}

/** Fetch one exclusive image's ciphertext (${src}.${slug}.bin, the build-time
 *  convention) and decrypt it into a blob URL; returns null on failure (the
 *  body keeps the original reference, and the image dies through the
 *  failed-image door like any other). */
export async function decryptImageToBlobUrl(
  assetSlug: string,
  src: string,
  meta: { iv: string; ct: string },
  key: CryptoKey,
): Promise<string | null> {
  try {
    const response = await fetch(`${encodeURI(src)}.${encodeURI(assetSlug)}.bin`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const sealed = await response.arrayBuffer();
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytesFromBase64(meta.iv) }, key, sealed);
    const url = URL.createObjectURL(new Blob([plain], { type: meta.ct }));
    return url;
  } catch {
    return null;
  }
}

export interface UnlockOptions {
  /** The bare slug naming the .bin image assets (defaults to the cacheKey) */
  assetSlug?: string;
}

/** Verify the password, decrypt, resolve the exclusive images in parallel
 *  (src swapped for blob URLs — both the attribute and the marpit
 *  background url() shapes are rewritten), and return the bundle.  The
 *  session cache (slug-keyed) is the host's policy — this function is
 *  stateless per call. */
export async function unlockEnvelope(
  cacheKey: string,
  locked: LockedEnvelope,
  password: string,
  options?: UnlockOptions,
): Promise<UnlockedBundle> {
  const bundle = await decryptEnvelope(locked, password);
  const imageEntries = Object.entries(bundle.images ?? {});
  if (imageEntries.length === 0) {
    return bundle;
  }
  const assetSlug = options?.assetSlug ?? cacheKey;
  const key = keysBySalt.get(locked.salt);
  if (!key) {
    return bundle;
  }
  const urls = await Promise.all(imageEntries.map(([src, meta]) => decryptImageToBlobUrl(assetSlug, src, meta, key)));
  let html = bundle.html;
  for (let i = 0; i < imageEntries.length; i += 1) {
    const src = imageEntries[i]?.[0];
    const url = urls[i];
    if (src && url) {
      html = html
        .split(`src="${src}"`)
        .join(`src="${url}"`)
        .split(`url(${src})`)
        .join(`url(${url})`)
        .split(`url("${src}")`)
        .join(`url("${url}")`)
        .split(`url('${src}')`)
        .join(`url('${url}')`);
    }
  }
  bundle.html = html;
  return bundle;
}

/** Session-level unlocked bundle cache (namespace key → plaintext bundle).
 *  Module-scoped and empty on first load/refresh so hydration matches SSR. */
const unlockedBundles = new Map<string, UnlockedBundle>();

export function getCachedUnlock<T extends UnlockedBundle = UnlockedBundle>(cacheKey: string): T | undefined {
  return unlockedBundles.get(cacheKey) as T | undefined;
}

/** Session-cached `unlockEnvelope`: returns the cached bundle on repeat visits
 *  in the same SPA session and stores freshly unlocked bundles under `cacheKey`. */
export async function unlockCachedEnvelope<T extends UnlockedBundle = UnlockedBundle>(
  cacheKey: string,
  locked: LockedEnvelope,
  password: string,
  options?: UnlockOptions,
): Promise<T> {
  const cached = unlockedBundles.get(cacheKey);
  if (cached) {
    return cached as T;
  }
  const bundle = (await unlockEnvelope(cacheKey, locked, password, options)) as T;
  unlockedBundles.set(cacheKey, bundle);
  return bundle;
}

/** Builds an `onSubmit` handler for `LockScreen` backed by `unlockCachedEnvelope`;
 *  returns `false` on `UnlockError` (wrong passphrase) and rethrows unexpected errors. */
export function createUnlockSubmit<T extends UnlockedBundle = UnlockedBundle>(
  cacheKey: string,
  locked: LockedEnvelope,
  onUnlock: (bundle: T) => void,
  options?: UnlockOptions,
): (password: string) => Promise<boolean> {
  return async (password) => {
    try {
      const bundle = await unlockCachedEnvelope<T>(cacheKey, locked, password, options);
      onUnlock(bundle);
      return true;
    } catch (error) {
      if (error instanceof UnlockError) {
        return false;
      }
      throw error;
    }
  };
}
