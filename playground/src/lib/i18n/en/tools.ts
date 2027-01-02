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

  "demo.tokens.liquid":
    "Liquid motion as the state-transfer medium: capillary Tabs indicator, droplet Switch, meniscus Meter, anime.js streaming reveal and typewriter carets.",
  "demo.tokens.liquidMotionOn": "Motion allowed — springs & WAAPI live",
  "demo.tokens.liquidMotionOff": "Motion off — instant exact targets",
  "demo.tokens.liquidTabPaper": "Paper",
  "demo.tokens.liquidTabGlass": "Glass",
  "demo.tokens.liquidTabInk": "Ink stamp",
  "demo.tokens.liquidTabsAria": "Resting material preview",
  "demo.tokens.liquidPanelPaper":
    "Cotton paper holds reading content with a static diffuse key light — liquid never rests on paper.",
  "demo.tokens.liquidPanelGlass":
    "Glass floats above content as chrome: static refraction, blur and saturation stay on resting chrome only.",
  "demo.tokens.liquidPanelInk":
    "Solid amber ink stamp carries primary actions; dark accent-contrast text never leaves the stamp face.",
  "demo.tokens.liquidPrincipleNote":
    "Liquid is the transfer medium BETWEEN resting surfaces — capillary bridge stretch, droplet squash and meniscus swell — never a fourth substrate. Zero SVG gooey filters, zero filter/backdrop-filter transitions; flights run on compositor-only WAAPI transforms through anime.js waapi, and CSS transitions share the same baked spring curve.",
  "demo.tokens.voiceLiquid": "Capillary indicator bridge glide",
  "demo.tokens.voicePress": "Switch detent & stamp press",
  "demo.tokens.voiceStream": "Open-tail float-up settle",
  "demo.tokens.dropletCardTitle": "Droplet thumb & stamp switch",
  "demo.tokens.dropletSwitchLabel": "Liquid droplet switch",
  "demo.tokens.dropletNote":
    "CSS translate carries travel on ease-spring; anime waapi adds transform-only scale/skew squash on the thumb.",
  "demo.tokens.meniscusCardTitle": "Meniscus fill level",
  "demo.tokens.liquidLevelLabel": "Fill level",
  "demo.tokens.surgeFull": "Surge to 100%",
  "demo.tokens.drainEmpty": "Drain to 0%",
  "demo.tokens.flowStepLabel": "Step fill",
  "demo.tokens.meniscusNote":
    "Meter scales fill on dur-base ease-spring with the non-color liquid-progress-fill crest; ProgressBar noses along the same capillary lip.",
  "demo.tokens.streamPlay": "Play liquid stream",
  "demo.tokens.streamReplay": "Replay stream",
  "demo.tokens.streamReset": "Clear",
  "demo.tokens.streamIdleHint": "Press play to feed 3-character wire chunks every 40 ms into StreamingMarkdown.",
  "demo.tokens.streamSpeedNote":
    "Try 0.5× / 1× / 2× on the global speed selector above: MotionProvider speed retunes anime engine tickers, useStreamReveal jitter release, liquid tail float-up and caret breathing live. The 40 ms timer only simulates network arrival — it never animates DOM.",
  "demo.tokens.streamSample":
    "Liquid never replaces **paper, glass or ink** — it carries state between them on a single `MOTION_SPRINGS.liquid` spring voice, settling cleanly when the stream closes.",
  "demo.tokens.typewriterTitle": "Typewriter & meniscus caret",
  "demo.tokens.typewriterSample": "One caret breathes on the shared meniscus curve.",
  "demo.tokens.typewriterReplay": "Replay typing",
  "demo.tokens.easeColorRole": "φ-symmetric S-curve for <color> crossfades (x1 = 1/φ², x2 = 1/φ)",

  "demo.tokens.phiCardBody1": "GRID_PHI 61.8% / 38.2% columns and editorial bands",
  "demo.tokens.phiCardBody2": "section-gap = card-gap × φ² page rhythm",
  "demo.tokens.phiCardBody3": "Type ladder groups φ^(1/3) rungs in threes; float whole-φ steps 14 → 23 → 37rem",
  "demo.tokens.silverCardBody1": "ISO A-paper fold invariance: aspect-silver keeps its ratio when halved",
  "demo.tokens.silverCardBody2": "grid-silver column split 1.414214fr : 1fr on lg+",
  "demo.tokens.silverCardBody3": "Functional leading round(size × √2, 4px) on caption / label / body / lead",
  "demo.tokens.sqrtPhiCardBody1": "Heading leading round(size × √φ, 4px) on subtitle / title / display",
  "demo.tokens.sqrtPhiCardBody2": "Modulor box step: 24px anchor scaled by √φⁿ onto the 4px grid",
  "demo.tokens.sqrtPhiCardBody3": "Half-steps between whole φ rungs: float 14→18→23rem and 12 / 16 / 20px gaps",
  "demo.tokens.silverFoldLabel": "Fold half width",
  "demo.tokens.silverFoldFull": "Full sheet",
  "demo.tokens.silverFoldHalf": "Folded half",
  "demo.tokens.silverFoldNote":
    "Both states keep class aspect-silver (aspect-ratio: var(--aspect-silver) = 1.414214 / 1). Width and height below are measured live with getBoundingClientRect().",
  "demo.tokens.silverGridNote":
    "grid-silver: 1 column below lg, 1.414214fr 1fr from lg upward (live column widths shown on lg+).",
  "demo.tokens.silverMainCol": "Primary column",
  "demo.tokens.silverSideCol": "Secondary column",
  "demo.tokens.typeRoleSpecimen": "Aa Ink Gold 0123",
  "demo.tokens.legoNote":
    "One role utility packs font-size, rounded line-height and weight together. Pair with font-serif or font-sans explicitly — hosts never hand-write font-size or line-height CSS.",
  "demo.tokens.legoLadder": "ladder",
  "demo.tokens.modRoleXs": "Micro icon slot / chip close",
  "demo.tokens.modRoleSm": "Compact toolbar button",
  "demo.tokens.modRoleMd": "Standard control icon box",
  "demo.tokens.modRoleLg": "Generous touch icon target",
  "demo.tokens.modRoleXl": "Primary action / feature stage",
  "demo.tokens.modRole2xl": "Hero icon / empty-state medallion",
  "demo.tokens.floatRoleXs": "Compact dropdown / slash menu",
  "demo.tokens.floatRoleSm": "Standard select / picker popover",
  "demo.tokens.floatRoleMd": "Rich picker / settings popover",
  "demo.tokens.floatRoleLg": "Wide popover / small sheet",
  "demo.tokens.floatRoleXl": "Command palette / dialog width",
  "demo.tokens.floatWidthNote":
    "Every float-w-* utility pairs its token width with max-width: calc(100vw - 1.5rem), so wide bars cap cleanly inside narrow viewports.",

  "demo.tokens.faviconOverlayLabel": "Golden construction overlay",
  "demo.tokens.faviconLegend":
    "Amber dashed hairlines: 38.2 (100/φ²) and 61.8 (100/φ). Subtle square: 16..84 safe frame. Diagonal ray: (50, 50) to (81, 81) at 50φ ≈ 80.90.",
  "demo.tokens.faviconStaticLabel": "Static SVG",
  "demo.tokens.faviconPhiDot":
    "Dot center (81, 81) = 50φ ≈ 80.90 on half-diagonal; r = 8 and stroke 13 are φ pair (8φ ≈ 12.94)",
  "demo.tokens.faviconPhiDesignA":
    "Main bar 42 × 68: 68/42 = 1.619 ≈ φ (0.06% error); sub bar height 42 = 68/φ = 42.02",
  "demo.tokens.faviconPhiDesignB": "Outer envelope 68 (x = 16..84), symmetric 16 margins, 15px clear gap to dot",
  "demo.tokens.faviconPhiSearchA": "Lens r = 21 with stroke 13: 21/13 = 1.615 ≈ φ (Fibonacci 13, 21)",
  "demo.tokens.faviconPhiSearchB": "Handle end x = 68: 68/φ = 42.03 = lens center x = 42",
  "demo.tokens.faviconPhiKvmA": "Right arm cut at y = 52: 52 − 16 = 36 vs 58/φ = 35.85 (≈ 1/φ of frame 58)",
  "demo.tokens.faviconPhiKvmB": "Chevron width 13 — Fibonacci rung",
  "demo.tokens.faviconPhiBlogA": "Top bar 54 / bottom bar 34: 34/54 = 0.630 ≈ 1/φ = 0.618 (Fibonacci 34)",
  "demo.tokens.faviconPhiBlogB": "Stroke 13 = 8φ (8 × 1.618 ≈ 12.94)",
  "demo.tokens.faviconPhiStudioA": "Star span 62: 62/100 = 0.62 ≈ 1/φ",
  "demo.tokens.faviconPhiStudioB": "Optical center anchored at (45, 45)",
  "demo.tokens.faviconGroundNote":
    "Favicon SVG ground stays transparent (viewBox 0 0 100 100) so dark browser tabs keep full contrast, while glyph ink uses φ-section satin stops (0% / 38.2% / 61.8% / 100%), a warm contact-shadow filter, and a liquid radial droplet dot. Inline <FamilyMark> and /favicons/*.svg share one primitive model.",
  "demo.tokens.sigGalleryTitle": "Signature transition gallery",
  "demo.tokens.sigGalleryLead":
    "Each control family moves by its own physical role on anime.js, responding live to the top motion switch and 0.5x/1x/2x speed selector — click, check, rate and pick to feel them.",
  "demo.tokens.sigSubStampGlide": "Liquid stamp glide · volume-conserving",
  "demo.tokens.sigSubDroplet": "Droplet thumb deformation",
  "demo.tokens.sigSubChipPop": "Stamp press rebound",
  "demo.tokens.sigSubImprint": "Square stamp imprint",
  "demo.tokens.sigSubInkDrop": "Ink drop into ring",
  "demo.tokens.sigSubStarWave": "Staggered star wave",
  "demo.tokens.sigSubSwatchPick": "Pigment pick spring",
} as const;
