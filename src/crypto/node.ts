// Node-only barrel (the `@hezhijie0327/zjdesign/crypto/node` subpath): the
// build-time sealing scheme. Host build scripts import the seal side from
// here; browser code imports the unlock side from the package root or
// `@hezhijie0327/zjdesign/crypto` instead. NEVER re-export this file from a
// browser entry — node:crypto cannot ride a browser graph.

export type {
  EnvPasswordLoaderOptions,
  KeyMaterial,
  LockedImageRegistry,
  LockedImageRegistryOptions,
  PasswordLoader,
  SecretRef,
} from "./seal.ts";
export {
  ARGON2ID_PARAMS,
  createEnvPasswordLoader,
  createLockedImageRegistry,
  deriveSecretKeys,
  keyFor,
  seal,
  sealBytes,
} from "./seal.ts";
