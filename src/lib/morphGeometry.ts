import {
  allocOutputs,
  buildPlan,
  cubicsToPathD,
  type IconInput,
  iconToCubics,
  interpPolar,
  type MorphPlan,
  resampleIcon,
  serialize,
} from "morphicons";

/** Pure icon morph geometry wrapper over morphicons' pure core (`morphicons` root — zero DOM,
 *  zero rAF, zero spring clock of its own). Time/spring interpolation is owned by anime.js. */

const canonCache = new Map<IconInput, string>();

/** Exact canonical `d` for an icon (`d` string passthrough; IconNode → canonical cubic `d`). */
export function canonicalIconD(icon: IconInput): string {
  const hit = canonCache.get(icon);
  if (hit !== undefined) return hit;
  const d = typeof icon === "string" ? icon : cubicsToPathD(iconToCubics(icon));
  if (canonCache.size > 256) canonCache.clear();
  canonCache.set(icon, d);
  return d;
}

export interface MorphBuffers {
  plan: MorphPlan;
  out: Float64Array[];
  closed: boolean[];
}

/** Preallocated morph pair buffers so per-frame interpolation allocates no point arrays. */
export function createMorphBuffers(fromInput: IconInput, toInput: IconInput): MorphBuffers {
  const plan = buildPlan(resampleIcon(fromInput), resampleIcon(toInput));
  return {
    plan,
    out: allocOutputs(plan),
    closed: plan.items.map((it) => it.closed),
  };
}

/** Path `d` at spring position `t`: `t<=0` exact source, settled (`done`) exact target canonical
 *  path (real curves, sharp corners), otherwise polar rotation/scale/shape-decomposed interpolation
 *  (works for `t>1` spring overshoot — never collapses through the center). */
export function morphDAt(buf: MorphBuffers, fromD: string, targetD: string, t: number, done = false): string {
  if (done) return targetD;
  if (t <= 0) return fromD;
  interpPolar(buf.plan, t, buf.out);
  return serialize(buf.out, buf.closed);
}
