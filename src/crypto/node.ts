// Node-only barrel (the `@hezhijie0327/zjdesign/crypto/node` subpath): the
// build-time sealing scheme. Host build scripts import the seal side from
// here; browser code imports the unlock side from the package root or
// `@hezhijie0327/zjdesign/crypto` instead. NEVER re-export this file from a
// browser entry — node:crypto cannot ride a browser graph.
export {
  ARGON2ID_PARAMS,
  deriveSecretKeys,
  type KeyMaterial,
  keyFor,
  type PasswordLoader,
  type SecretRef,
  seal,
} from "./seal.ts";
