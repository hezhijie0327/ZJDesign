// markdown-it-deflist ships no types — the plugin signature is the md-core
// (state, token) shape deckCallouts already uses structurally.
declare module "markdown-it-deflist" {
  type MarkdownItDeflistPlugin = (md: unknown) => void;
  const deflist: MarkdownItDeflistPlugin;
  export default deflist;
}
