// Pure model helpers for the playground Workbench. Models are plain objects of
// immutable primitives (or small primitive arrays); Workbench owns the live state.

export type ModelPatch<S> = Partial<S> | ((model: S) => Partial<S>);

export interface WorkbenchPreset<S> {
  id: string;
  label: string;
  /** Patch merged over defaults so presets are deterministic, never order-dependent. */
  state: Partial<S>;
}

export function applyModelPatch<S extends object>(model: S, patch: ModelPatch<S>): S {
  const resolved = typeof patch === "function" ? patch(model) : patch;
  return { ...model, ...resolved } as S;
}

export function applyFieldPatch<S extends object, K extends keyof S>(model: S, key: K, value: S[K]): S {
  return { ...model, [key]: value } as S;
}

export function applyPresetModel<S extends object>(defaults: S, presetState: Partial<S>): S {
  return { ...defaults, ...presetState } as S;
}

/** Value equality for model scalars and small primitive arrays (never reference-only arrays). */
export function sameModelValue(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, i) => Object.is(item, b[i]));
  }
  return false;
}

export function sameModel<S extends object>(a: S, b: S): boolean {
  const aKeys = Object.keys(a);
  const bKeys = Object.keys(b);
  if (aKeys.length !== bKeys.length) return false;
  return aKeys.every(
    (key) =>
      Object.hasOwn(b, key) && sameModelValue((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key]),
  );
}
