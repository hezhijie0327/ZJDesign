// Browser barrel: the unlock side only. The Node-only sealing half lives in
// ./node.ts (the `@hezhijie0327/zjdesign/crypto/node` subpath) — it imports
// node:crypto, which must stay out of every browser-reachable graph (a dev
// server cannot tree-shake it away: the externalized-module stub throws as
// soon as the barrel is evaluated).
export type { LockedEnvelope, UnlockedBundle } from "./types.ts";
export type { UnlockOptions } from "./unlock.ts";
export {
  createUnlockSubmit,
  decryptEnvelope,
  decryptImageToBlobUrl,
  getCachedUnlock,
  UnlockError,
  unlockCachedEnvelope,
  unlockEnvelope,
} from "./unlock.ts";
