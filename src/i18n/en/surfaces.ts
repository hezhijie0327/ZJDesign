// Domain wordbook module: surfaces. Composed in en.ts — do not edit generated counts by hand; add keys here.
export const enSurfaces = {
  "taggraph.title": "Graph",
  "taggraph.stats": "{tags} tags · {links} links",
  "taggraph.hint": "Scroll to zoom · drag to pan · click a tag to see related content",
  "taggraph.empty": "No tag graph yet",
  "taggraph.empty_line": "After a few research runs, the tags connect into a graph here.",
  "taggraph.error": "The graph failed to load -- refresh to retry.",
  "taggraph.clear": "Clear",
  "print.button": "Print / Save as PDF",
  "print.close": "Close preview",
  "print.hint":
    "Dialog didn't open? This preview is the print view — output it via your browser menu's Print (⌘P / Ctrl+P), or open this site in a system browser to print.",

  // Command palette
  "lock.eyebrow": "Sealed Letter",
  "lock.title": "This letter is sealed",
  "lock.description": "Enter the passphrase to open it — decryption happens only in your browser.",
  "lock.label": "Passphrase",
  "lock.placeholder": "Enter passphrase",
  "lock.show": "Show passphrase",
  "lock.hide": "Hide passphrase",
  "lock.submit": "Open",
  "lock.pending": "Opening…",
  "lock.wrong": "Wrong passphrase — please try again.",
  "lock.stamp": "SEALED",

  // Lightbox
  "lightbox.close": "Close",
  "lightbox.prev": "Previous image",
  "lightbox.next": "Next image",
  "lightbox.zoomOut": "Zoom out",
  "lightbox.zoomIn": "Zoom in",
  "lightbox.zoomReset": "Reset zoom",
  "lightbox.reveal": "View original",

  // Deck player
  "deck.slide": "Slide",
  "deck.slideN": "Slide {n} of {m}",
  "deck.prev": "Previous slide",
  "deck.next": "Next slide",
  "deck.notes": "Speaker notes",
  "deck.modeStacked": "View all",
  "deck.modePaged": "Present",
  "deck.fullscreen": "Fullscreen",
  "deck.exitFullscreen": "Exit fullscreen",
  "deck.print": "Print deck (one slide per page)",
  "deck.printHint":
    "No print dialog? This preview is the print content — output it from your browser's Print menu (⌘P / Ctrl+P).",

  // Editorial list & navigation
  "post.locked": "Locked",
  "post.deck": "Slides",
  "post.copyMarkdown": "Copy as Markdown",
  "post.prev": "Previous",
  "post.next": "Next",
  "post.nav": "Post navigation",

  // Markdown islands
  "mermaid.figure": "Mermaid diagram",
  "mermaid.collapse": "Collapse diagram",
  "mermaid.expand": "Expand diagram",
  "mermaid.source": "View source",
  "mermaid.diagram": "View diagram",
  "mermaid.zoom": "Open diagram viewer",
  "mermaid.loading": "Rendering diagram",
  "mermaid.error": "Diagram syntax error",
  "geo.figure": "GeoJSON map",

  // Comments (giscus)
  "comments.title": "Comments",
  "comments.notConfigured": "Comments are on the way",
  "comments.notConfiguredBlurb": "The comment section will appear here once giscus is configured.",

  // 404 / NotFound
  "notFound.description": "This page doesn't exist or has moved.",
  "notFound.action": "Back to home",

  // Dossier units
  "dossier.ageUnit": "years old",
  "dossier.expUnit": "years of experience",
  "dossier.yearUnit": "years",

  // Virtual keyboard
  model_viewer_label: "3D model",
  model_viewer_load: "Load 3D preview",
  model_viewer_reset: "Reset view",
  model_viewer_expand: "Open in lightbox",
  model_viewer_failed: "3D preview unavailable",
  "keyboard.title": "Virtual keyboard",
  "keyboard.close": "Close",

  // Virtual touchpad
  "touchpad.title": "Virtual touchpad",
  "touchpad.left": "Left click",
  "touchpad.right": "Right click",
} as const;
