// The sealed-content envelope contract (the ZJBlog locked-post pipeline,
// family-wide): build-time AES-256-GCM encryption on the Node side, browser
// decryption through Argon2id + WebCrypto — every parameter rides the
// envelope, so the scheme can evolve without breaking old artifacts.

export interface LockedEnvelope {
  /** Envelope format version */
  v: 1;
  /** Argon2id: memory (KiB) / iterations / parallelism / derived key bytes */
  m: number;
  t: number;
  p: number;
  len: number;
  /** base64: 16B random salt (unique per post per build; regenerated on
   *  every rebuild) */
  salt: string;
  /** base64: 12B random IV */
  iv: string;
  /** base64: AES-256-GCM ciphertext (auth tag appended, i.e. WebCrypto's
   *  native format) */
  ciphertext: string;
}

/** The decrypted body bundle (isomorphic to the build-time envelope
 *  plaintext).  `toc` is the host's own outline shape (the package never
 *  interprets it). */
export interface UnlockedBundle<TToc = unknown> {
  html: string;
  toc?: TToc;
  /** The exclusive-image IV table (src → IV + decrypted MIME), with .bin
   *  assets fetched by the host's own convention */
  images?: Record<string, { iv: string; ct: string }>;
  /** Raw Markdown source (sealed resumes feed their copy button from
   *  session memory — the plaintext never exists on disk) */
  markdown?: string;
}
