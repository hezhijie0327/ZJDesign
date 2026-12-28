// Cross-platform tsc spawner for the doc/example test harnesses: the
// `node_modules/.bin/tsc` shim is an extensionless shell script that
// spawnSync cannot execute on Windows (status comes back null), so always go
// through node with the resolved compiler JS entry. The per-case temp dirs
// link node_modules via a directory junction, which needs no elevation there.
import { type SpawnSyncOptionsWithStringEncoding, type SpawnSyncReturns, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { join } from "node:path";

const req = createRequire(join(process.cwd(), "package.json"));
const TSC_ENTRY = join(req.resolve("typescript/package.json"), "..", "bin", "tsc");

export function spawnTsc(
  args: string[],
  opts: Partial<SpawnSyncOptionsWithStringEncoding> = {},
): SpawnSyncReturns<string> {
  const r = spawnSync(process.execPath, [TSC_ENTRY, ...args], {
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
    ...opts,
  });
  return r as SpawnSyncReturns<string>;
}
