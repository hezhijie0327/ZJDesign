---

name: zj-brand-favicon
description: Generate consistent SVG favicons and brand icons following the ZJ product matrix design system (warm amber gradient, rounded thick strokes, golden-ratio layout, and signature bottom-right anchor dot). Use whenever the user asks to create, design, or update an SVG favicon, app icon, or project logo for a new service or sub-project in their ecosystem. Also covers family CLI startup banners (ANSI Shadow ASCII art).
---

# ZJ Brand Favicon Generator

Generate clean, scalable SVG favicons that match the established ZJ product matrix visual identity (ZJBlog, ZJSearch, KVM, Studio, Design). Every icon pairs a minimal geometric metaphor with a signature bottom-right anchor dot so all browser tabs and bookmarks share an unmistakable family look.

## When to Use

- The user wants a new SVG favicon or icon for a sub-project, microservice, or internal tool.
- The user asks to redesign or align an existing icon with their ZJ product suite style.
- The user mentions generating icons with the warm amber/gold gradient and bottom-right dot motif.

## Design System Specifications

Apply these exact design tokens to keep every icon visually consistent at both large previews and `16x16` browser tab sizes:

1. **Canvas & Safe Area**
   - Always use `viewBox="0 0 100 100"` with `width="100" height="100"` and a transparent background.
   - Keep primary artwork within the `15` to `84` coordinate range (roughly 15% outer safe margin) so icons never clip against rounded browser tab masks.

2. **Material Layers (Paper + Ink Stamp + Liquid)**
   - **Transparent ground, always**: keep the `<svg>` canvas transparent (`fill="none"` / no root background rect — never paint a background `<rect>` into glyph SVGs; browser tabs can be dark). Only standalone maskable / `apple-touch-icon` PNG rasters add a solid `#faf9f6` paper ground.
   - **Burnished satin ink (墨章)** — one `<linearGradient>` with a unique ID per icon (`id="zj<ProjectName>Grad"`, or `familyGradientId(product)`), diagonal top-left to bottom-right (`x1="0%" y1="0%" x2="100%" y2="100%"`), with **φ-golden-section stops** (`1/φ² ≈ 0.381966 → 38.2%`, `1/φ ≈ 0.618034 → 61.8%`) under a fixed top-left ~135° key light:
     - `0%`: `#FFDC85` (sunlit warm ivory-gold crest)
     - `38.2%`: `#F6C84C` (warm bright gold)
     - `61.8%`: `#E2A318` (deep amber)
     - `100%`: `#B97A0B` (burnished warm rim shadow)
   - **Paper contact shadow** — a `<filter>` (`id="<gradId>Shadow"`, `x="-20%" y="-20%" width="140%" height="145%"`, `color-interpolation-filters="sRGB"`) containing one `<feDropShadow dx="0" dy="1.4" stdDeviation="1.5" flood-color="#7A4E06" flood-opacity="0.25" />`. Wrap the canonical glyph shapes (and ONLY the glyph shapes — never the dot or custom caller glyph paths) in `<g filter="url(#<gradId>Shadow)">…</g>` so overlapping sub-shapes cast ONE shared outer shadow with no internal seams.

3. **Signature Brand Anchor Dot (Liquid Amber Droplet 液体水珠)**
   - Every icon includes `<circle cx="81" cy="81" r="8" fill="url(#<dotGradId>)" />` where `<dotGradId>` is `${gradId}Dot` (unique per icon/instance), an off-center `<radialGradient>` defined AFTER the body `<linearGradient>` in `<defs>`:
     - `<radialGradient>` params: `cx="32%" cy="28%" r="75%" fx="30%" fy="26%"`
     - `0%`: `#FFE9A8` (warm specular glint cap — never stark pure white)
     - `38.2%`: `#F8CA48` (gold shoulder)
     - `61.8%`: `#E2A318` (amber core)
     - `100%`: `#B87B0C` (bottom-right refractive rim shadow)
   - `hideDot` omits this `<circle>` entirely; `FamilyMark` custom `glyph` paths stay a single unfiltered `<path>` with the caller's `strokeWidth` (still using the satin body gradient).
   - Maintain a clear gap of at least `7` to `10` units between the main subject and the `(81, 81)` dot so they never visually merge when downscaled to `16x16`.

4. **Stroke Weight & Corner Geometry**
   - Use bold strokes (`stroke-width="10"` to `13`) so lines stay crisp at `16x16` pixels. Use `12.5` to `13` for open letters/shapes and `10` to `10.5` for enclosed containers so internal negative space does not feel cramped.
   - Apply `stroke-linecap="round"` and `stroke-linejoin="round"` to all paths and lines.
   - For filled rectangular blocks, use generous corner radii (`rx="7"` to `9`). Eliminate all sharp 90-degree corners.

5. **Golden Ratio Composition (`φ = 1.618034`, `√2 = 1.414214`, `√φ = 1.272020`)**
   - Anchor dot center `(81, 81)` sits on the exact φ section of the half-diagonal from canvas center: `50 × φ = 80.90` → `81`; radius `r = 8` and primary stroke `13` follow `8 × φ ≈ 12.94` (Fibonacci 8 / 13 pair).
   - `design` bento pair uses φ rectangle ratio `68 / 42 = 1.619` (main bar `42×68` at `16..58` × `16..84`), companion bar height `42` (`68 / φ = 42.02`), outer envelope width `68` on `16..84` (symmetric 16px margins on all four sides, 15px clear gap to the dot).
   - `search` lens radius `21` with stroke `13` (`21 / 13 = 1.615 ≈ φ`); handle tip `x = 68` satisfies `68 / φ ≈ 42.0` (lens center).
   - `kvm` open frame right arm ends at `y = 52` (`52 - 16 ≈ (74 - 16) / φ = 35.85`, golden vertical cut of the frame); chevron span `13`.
   - `blog` bottom bar `34` vs top bar `54` (`34 / 54 ≈ 0.63`); `studio` star span `62` (`62 / 100 ≈ 1/φ = 0.618`). All sit inside the `16..84` φ safe frame so 16×16 tabs and rounded masks never clip.

## Workflow

1. **Extract Core Metaphor**: Translate the project's domain into 1 to 2 simple geometric primitives (e.g., terminal window + prompt for infrastructure, 4-point sparkle for AI/creative tools, Bento grid blocks for UI/design showcases, or a bold geometric initial for flagship portals).
2. **Draft Coordinates**: Lay out the primitives on the `100x100` grid, verifying safe margins, stroke thickness, and clearance around `cx="81" cy="81" r="8"`.
3. **Output Clean SVG**: Provide ready-to-save `.svg` code with a unique gradient ID and briefly explain the visual metaphor.

## Reference Examples

### Flagship Lettermark (`ZJBlog`)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <title>ZJBlog</title>
  <defs>
    <linearGradient id="zjBlogGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFDC85" />
      <stop offset="38.2%" stop-color="#F6C84C" />
      <stop offset="61.8%" stop-color="#E2A318" />
      <stop offset="100%" stop-color="#B97A0B" />
    </linearGradient>
    <radialGradient id="zjBlogGradDot" cx="32%" cy="28%" r="75%" fx="30%" fy="26%">
      <stop offset="0%" stop-color="#FFE9A8" />
      <stop offset="38.2%" stop-color="#F8CA48" />
      <stop offset="61.8%" stop-color="#E2A318" />
      <stop offset="100%" stop-color="#B87B0C" />
    </radialGradient>
    <filter id="zjBlogGradShadow" x="-20%" y="-20%" width="140%" height="145%" color-interpolation-filters="sRGB">
      <feDropShadow dx="0" dy="1.4" stdDeviation="1.5" flood-color="#7A4E06" flood-opacity="0.25" />
    </filter>
  </defs>
  <g filter="url(#zjBlogGradShadow)">
    <path d="M 22 22 H 76 L 22 74 H 56" fill="none" stroke="url(#zjBlogGrad)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" />
  </g>
  <circle cx="81" cy="81" r="8" fill="url(#zjBlogGradDot)" />
</svg>
```

### Container + Symbol (`KVM`)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <title>ZJKVM</title>
  <defs>
    <linearGradient id="zjKvmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFDC85" />
      <stop offset="38.2%" stop-color="#F6C84C" />
      <stop offset="61.8%" stop-color="#E2A318" />
      <stop offset="100%" stop-color="#B97A0B" />
    </linearGradient>
    <radialGradient id="zjKvmGradDot" cx="32%" cy="28%" r="75%" fx="30%" fy="26%">
      <stop offset="0%" stop-color="#FFE9A8" />
      <stop offset="38.2%" stop-color="#F8CA48" />
      <stop offset="61.8%" stop-color="#E2A318" />
      <stop offset="100%" stop-color="#B87B0C" />
    </radialGradient>
    <filter id="zjKvmGradShadow" x="-20%" y="-20%" width="140%" height="145%" color-interpolation-filters="sRGB">
      <feDropShadow dx="0" dy="1.4" stdDeviation="1.5" flood-color="#7A4E06" flood-opacity="0.25" />
    </filter>
  </defs>
  <g filter="url(#zjKvmGradShadow)">
    <path d="M 78 52 V 27 A 11 11 0 0 0 67 16 H 26 A 11 11 0 0 0 15 27 V 63 A 11 11 0 0 0 26 74 H 60" fill="none" stroke="url(#zjKvmGrad)" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 32 37 L 45 45 L 32 53" fill="none" stroke="url(#zjKvmGrad)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
  </g>
  <circle cx="81" cy="81" r="8" fill="url(#zjKvmGradDot)" />
</svg>
```

### Bento Layout (`Design`)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <title>ZJDesign</title>
  <defs>
    <linearGradient id="zjDesignGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFDC85" />
      <stop offset="38.2%" stop-color="#F6C84C" />
      <stop offset="61.8%" stop-color="#E2A318" />
      <stop offset="100%" stop-color="#B97A0B" />
    </linearGradient>
    <radialGradient id="zjDesignGradDot" cx="32%" cy="28%" r="75%" fx="30%" fy="26%">
      <stop offset="0%" stop-color="#FFE9A8" />
      <stop offset="38.2%" stop-color="#F8CA48" />
      <stop offset="61.8%" stop-color="#E2A318" />
      <stop offset="100%" stop-color="#B87B0C" />
    </radialGradient>
    <filter id="zjDesignGradShadow" x="-20%" y="-20%" width="140%" height="145%" color-interpolation-filters="sRGB">
      <feDropShadow dx="0" dy="1.4" stdDeviation="1.5" flood-color="#7A4E06" flood-opacity="0.25" />
    </filter>
  </defs>
  <g filter="url(#zjDesignGradShadow)">
    <rect x="16" y="16" width="42" height="68" rx="8" fill="url(#zjDesignGrad)" />
    <rect x="70" y="16" width="14" height="42" rx="7" fill="url(#zjDesignGrad)" />
  </g>
  <circle cx="81" cy="81" r="8" fill="url(#zjDesignGradDot)" />
</svg>
```

## CLI Startup Banners (ANSI Shadow)

Family CLI projects (ZJDNS, ZJDDNS, …) open with an ASCII art startup banner: the product name rendered in the **ANSI Shadow** figlet font with a trailing `.` — the period's 2-row glyph (`██╗` / `╚═╝`) anchors the bottom-right corner, the ASCII counterpart of the favicon anchor dot — followed by a `  {version}` line, the tagline (word-wrapped to the block width — it never widens the banner), the repo URL (kept on one line — the only line allowed to widen it), and the `\o/` searchlight on an underscore ground line — the `o` lamp with the `\ /` beam, parked under the project name where it sits in the repo URL line. The ground always spans the widest line of the block (long taglines and URLs included) and the art stays centered on it; the searchlight is not optional.

### ZJDNS

```text
███████╗     ██╗██████╗ ███╗   ██╗███████╗
╚══███╔╝     ██║██╔══██╗████╗  ██║██╔════╝
  ███╔╝      ██║██║  ██║██╔██╗ ██║███████╗
 ███╔╝  ██   ██║██║  ██║██║╚██╗██║╚════██║
███████╗╚█████╔╝██████╔╝██║ ╚████║███████║██╗
╚══════╝ ╚════╝ ╚═════╝ ╚═╝  ╚═══╝╚══════╝╚═╝
  {version}

  High performance recursive DNS server
  https://github.com/hezhijie0327/ZJDNS
___________________________________\o/_______
```

### ZJDDNS

```text
███████╗     ██╗██████╗ ██████╗ ███╗   ██╗███████╗
╚══███╔╝     ██║██╔══██╗██╔══██╗████╗  ██║██╔════╝
  ███╔╝      ██║██║  ██║██║  ██║██╔██╗ ██║███████╗
 ███╔╝  ██   ██║██║  ██║██║  ██║██║╚██╗██║╚════██║
███████╗╚█████╔╝██████╔╝██████╔╝██║ ╚████║███████║██╗
╚══════╝ ╚════╝ ╚═════╝ ╚═════╝ ╚═╝  ╚═══╝╚══════╝╚═╝
  {version}

  Lightweight zero-dependency DDNS updater
  https://github.com/hezhijie0327/ZJDDNS
____________________________________\o/______________
```

Render new names with the local generator — the playground's **CLI banner** demo (`#brand/cli-banner`, `playground/src/demos/brand2.tsx` + `playground/src/lib/ansiShadow.ts`, embeds the stock ANSI Shadow `.flf`, offline). Never hand-draw glyphs.

## Gotchas

- **Duplicate Gradient / Filter IDs**: Always assign a project-specific `id` to `<linearGradient>` (`zjMonitorGrad`), and derive the `<radialGradient>` (`${gradId}Dot`) and `<filter>` (`${gradId}Shadow`) IDs from it. React `FamilyMark` appends `useId()` per mount so every inline instance is unique. If multiple SVGs share identical IDs inline on one page, browsers resolve `url(#…)` to the first matching def.
- **Filter Scope & Region**: Keep `<g filter="url(#…)">` around canonical glyph shapes only (never the droplet dot), keep `color-interpolation-filters="sRGB"` so the warm umber shadow never darkens into grey mud, and never enlarge `stdDeviation` above `1.5` or `flood-opacity` above `0.25` (muddies `16x16`).
- **Over-crowded Interiors**: Enclosed shapes (like terminal boxes or frames) look bloated if drawn with `stroke-width="13"`. Drop enclosed frame strokes down to `10` or `10.5` to preserve clean negative space.
- **Excessive Detail**: Never add more than 2 distinct shapes or thin internal lines; anything thinner than `9` units blurs into noise at `16x16`.
