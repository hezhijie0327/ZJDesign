/** The compatibility barrel: the package's main entry re-exports the
 *  whole tree through this file, so host imports keep working across
 *  the atoms / elements / matter regrouping. New components live in
 *  their tier (src/atoms, src/elements, src/matter) and are re-exported
 *  here — this file never defines UI itself. */

export * from "../atoms/index.ts";
export * from "../elements/index.ts";
export * from "../matter/index.ts";
