// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

// Build-time sealing (Node-only — the client bundle never imports this
// file): Argon2id key derivation + AES-256-GCM encryption producing the
// LockedEnvelope the browser unlock reads.  The password SUPPLY is
// host-owned (a callback — the blog reads BLOG_SECRET_<NAME> env vars with
// .env fallbacks and a local ephemeral-password exemption); this module is
// the pure scheme.

import { createCipheriv, randomBytes } from "node:crypto";
import type { LockedEnvelope } from "./types.ts";

/** Argon2id parameters (the hardened tier of the OWASP 2023+ recommendation,
 *  64 MiB / t=3 / p=1 / 32B output).  A single client-side derivation takes
 *  ~100-300ms — a natural throttle on wrong-password retries.  The
 *  parameters are archived with the envelope; the client decrypts using the
 *  envelope's values — parameters can evolve without breaking old posts. */
export const ARGON2ID_PARAMS = { m: 65536, t: 3, p: 1, len: 32 } as const;

export interface SecretRef {
  /** Key namespace: blogs and travels slugs can share a name, so always
   *  `<kind>:<slug>` */
  key: string;
  /** Readable location for error messages (e.g. blogs/xxx.md) */
  context: string;
  /** The secret name the host's password loader resolves */
  secretName: string;
  /** Reuse another ref's key material (same salt and key).  Sibling
   *  variants sealed under one passphrase share it: unlocking either opens
   *  the other with no second prompt.  Must name a ref derived before it. */
  shareKeyWith?: string;
}

export interface KeyMaterial {
  key: Buffer;
  salt: Buffer;
}

/** name → password.  Fail-closed belongs to the host loader: any unmet
 *  step throws and terminates the build (never silently degrade to
 *  plaintext). */
export type PasswordLoader = (ref: SecretRef) => string;

interface MaterialEntry extends KeyMaterial {
  fromDerivation: boolean;
}

const keyMaterials = new Map<string, MaterialEntry>();

/** Pre-derive keys (Argon2id is an async API while the content pipeline is
 *  fully synchronous — same pattern as shiki: await the heavy lifting at
 *  module load time, keeping request/build paths synchronous).  Each ref
 *  gets its own salt; refs sharing a secret name still get distinct keys
 *  unless shareKeyWith links them. */
export async function deriveSecretKeys(refs: SecretRef[], loadPassword: PasswordLoader): Promise<void> {
  const { argon2id } = await import("hash-wasm");
  for (const ref of refs) {
    if (ref.shareKeyWith !== undefined) {
      const shared = keyMaterials.get(ref.shareKeyWith);
      if (!shared) {
        throw new Error(
          `[crypto] ${ref.context}: shareKeyWith "${ref.shareKeyWith}" has no key material — it must be derived first`,
        );
      }
      keyMaterials.set(ref.key, shared);
      continue;
    }
    const password = loadPassword(ref);
    const salt = randomBytes(16);
    const key = Buffer.from(
      await argon2id({
        password,
        salt,
        iterations: ARGON2ID_PARAMS.t,
        parallelism: ARGON2ID_PARAMS.p,
        memorySize: ARGON2ID_PARAMS.m,
        hashLength: ARGON2ID_PARAMS.len,
        outputType: "binary",
      }),
    );
    keyMaterials.set(ref.key, { key, salt, fromDerivation: true });
  }
}

/** The pre-derived content key (derived assets of the same post — sealed
 *  images — reuse the same password key). */
export function keyFor(key: string): Buffer {
  const material = keyMaterials.get(key);
  if (!material) {
    throw new Error(`[crypto] ${key}: key not pre-derived (deriveSecretKeys does not cover it — pipeline bug)`);
  }
  return material.key;
}

/** Encrypt a content bundle (synchronous; plaintext = JSON { html, toc,
 *  images? }, serialized by the caller).  The auth tag is appended after
 *  the ciphertext, matching WebCrypto AES-GCM's ciphertext layout. */
export function seal(key: string, plaintext: string): LockedEnvelope {
  const material = keyMaterials.get(key);
  if (!material) {
    throw new Error(`[crypto] ${key}: key not pre-derived (deriveSecretKeys does not cover it — pipeline bug)`);
  }
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", material.key, iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final(), cipher.getAuthTag()]);
  return {
    v: 1,
    ...ARGON2ID_PARAMS,
    salt: material.salt.toString("base64"),
    iv: iv.toString("base64"),
    ciphertext: ciphertext.toString("base64"),
  };
}
