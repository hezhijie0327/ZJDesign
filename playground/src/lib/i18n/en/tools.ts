// Domain wordbook module: tools. Composed in en.ts — do not edit generated counts by hand; add keys here.
export const enTools = {
  "demo.crypto.sealed": "The sealed-content demo — the envelope rides the page, the password opens it.",
  "crypto.prompt": "This file is sealed. Enter the password to decrypt it in session memory.",
  "crypto.passwordLabel": "Password",
  "crypto.passwordPlaceholder": "Password",
  "crypto.unlock": "Unlock",
  "crypto.unlocked": "Unlocked — decrypted in session memory only",
  "crypto.relock": "Seal it again",
  "crypto.failed": "Wrong password — the content is unrecoverable",
  "crypto.hint": "Demo password: ZJDesign",
  "demo.crypto.unlockSubmit": "createUnlockSubmit wiring over the sealed envelope fixture.",
  "demo.tokens.palette":
    "Every color token ZJDesign components read, grouped by role with live light and dark values, paired UI scenes and optical materials.",
  "demo.tokens.spacing":
    "Layout rhythm, 4px spacing grid and φ frame proportions — read live from computed CSS variables.",
  "demo.tokens.motion":
    "Token easing curves, φ duration tracks, material keyframes and JS spring voices — play them side by side.",
  "demo.crypto.lockScreen": "Sealed-letter passphrase gate on torn-edge paper with reveal toggle and SEALED postmark.",
  "crypto.submitWiring":
    "createUnlockSubmit wiring: a wrong password resolves false, the right one unlocks through unlockCachedEnvelope.",
  "crypto.submitUnlocked": "Envelope unlocked — submit resolved true and handed over the bundle.",
  "crypto.submitLockAgain": "Lock again",
  "crypto.submitFailed": "Wrong password — submit resolved false.",
  "crypto.submitHint":
    "Fixture envelope password: ZJDesign. Re-unlocking after a re-lock is instant (the bundle cache).",
  // charts
  "demo.tokens.spacingNote": "— layout rhythm tokens (cards within a section / sections apart)",
  "demo.tokens.phiNote":
    "Type base–6xl steps by φ^(1/3) from the 16px base anchor; micro–sm are ergonomic UI tiers. Radii and durations step by φ.",
  "demo.tokens.specimen": "Warm paper",
  "demo.tokens.phi":
    "Ergonomic compact type tiers beside the φ-derived display, radius and duration scales, read live from computed CSS (DESIGN.md §9).",
  "demo.tokens.motionNote": "Every run re-mounts the chips (key = nonce) so the entrance animation replays.",
  "demo.tokens.replay": "▶ replay",
  // virtual input
  "demo.tokens.fragments": "Every string fragment from ./styles with live specimens and copyable class names.",
} as const;
