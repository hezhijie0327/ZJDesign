// Domain wordbook module: tools. Composed in en.ts — do not edit generated counts by hand; add keys here.
export const enTools = {
  "demo.crypto.sealed":
    "Sealed-content demo: the encrypted envelope ships with the page and a password unlocks it in session memory.",
  "crypto.prompt": "This file is sealed. Enter the password to decrypt it in session memory.",
  "crypto.passwordLabel": "Password",
  "crypto.passwordPlaceholder": "Password",
  "crypto.unlock": "Unlock",
  "crypto.unlocked": "Unlocked — decrypted in session memory only",
  "crypto.relock": "Seal it again",
  "crypto.failed": "Wrong password — unable to decrypt content",
  "crypto.hint": "Demo password: ZJDesign",
  "demo.crypto.unlockSubmit": "createUnlockSubmit wired to a sealed envelope fixture.",
  "demo.tokens.palette":
    "All color tokens read by ZJDesign components, grouped by role with live light and dark values, UI scenes, and materials.",
  "demo.tokens.spacing":
    "Layout rhythm, 4px spacing grid and φ frame proportions — read live from computed CSS variables.",
  "demo.tokens.motion":
    "Token easing curves, φ duration tracks, material keyframes, and JS spring presets — play side by side.",
  "demo.crypto.lockScreen":
    "Passphrase unlock screen on flat cotton paper with a show/hide toggle and a SEALED postmark.",
  "crypto.submitWiring":
    "createUnlockSubmit behavior: resolves false on a wrong password and unlocks via unlockCachedEnvelope on the right one.",
  "crypto.submitUnlocked": "Envelope unlocked — submit resolved true and passed the bundle.",
  "crypto.submitLockAgain": "Lock again",
  "crypto.submitFailed": "Wrong password — submit resolved false.",
  "crypto.submitHint":
    "Fixture envelope password: ZJDesign. Re-unlocking after locking again is instant via the bundle cache.",
  // charts
  "demo.tokens.spacingNote": "— layout rhythm tokens (within a section / between sections)",
  "demo.tokens.phiNote":
    "Type base–6xl steps by φ^(1/3) from the 16px base anchor; micro–sm are ergonomic UI tiers. Radii and durations step by φ.",
  "demo.tokens.specimen": "Warm paper",
  "demo.tokens.phi":
    "Ergonomic compact type tiers beside the φ-derived display, radius and duration scales, read live from computed CSS (DESIGN.md §9).",
  "demo.tokens.motionNote": "Each run re-mounts the chips (key = nonce) to replay their entrance animation.",
  "demo.tokens.replay": "▶ replay",
  // virtual input
  "demo.tokens.fragments": "All string fragments from ./styles with live examples and copyable class names.",
} as const;
