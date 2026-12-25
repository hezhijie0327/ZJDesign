/** Run a height-ease step after two animation frames (layout settle), or
 *  synchronously when motion is disallowed. Returns a cancel cleanup so
 *  unmount / re-toggle can drop pending frames without stale state writes. */
export function scheduleClampFrame(apply: () => void, motionAllowed: boolean): () => void {
  if (!motionAllowed) {
    apply();
    return () => {};
  }
  let inner = 0;
  const outer = requestAnimationFrame(() => {
    inner = requestAnimationFrame(apply);
  });
  return () => {
    cancelAnimationFrame(outer);
    if (inner) cancelAnimationFrame(inner);
  };
}
