// Node-only barrel (the `@hezhijie0327/zjdesign/crypto/node` subpath): the
// build-time sealing scheme. Host build scripts import the seal side from
// here; browser code imports the unlock side from the package root or
// `@hezhijie0327/zjdesign/crypto` instead. NEVER re-export this file from a
// browser entry — node:crypto cannot ride a browser graph.
export {
  ARGON2ID_PARAMS,
  createEnvPasswordLoader,
  createLockedImageRegistry,
  deriveSecretKeys,
  type EnvPasswordLoaderOptions,
  type KeyMaterial,
  keyFor,
  type LockedImageRegistry,
  type LockedImageRegistryOptions,
  type PasswordLoader,
  type SecretRef,
  seal,
  sealBytes,
} from "./seal.ts";
