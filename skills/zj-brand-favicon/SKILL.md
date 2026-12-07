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

2. **Color & Gradient Tokens**
   - Define a unique `<linearGradient>` ID per icon (e.g., `id="zj<ProjectName>Grad"`) running diagonally from top-left (`x1="0%" y1="0%"`) to bottom-right (`x2="100%" y2="100%"`).
   - Start color: `#F6C84C` (warm bright gold).
   - End color: `#E2A318` (deep amber).
   - Anchor dot fill: solid `#E2A318` to visually anchor the bottom-right corner.

3. **Signature Brand Anchor Dot**
   - Every icon must include a solid circle at `cx="81" cy="81" r="8"` filled with `#E2A318`.
   - Maintain a clear gap of at least `7` to `10` units between the main subject and the `(81, 81)` dot so they never visually merge when downscaled to `16x16`.

4. **Stroke Weight & Corner Geometry**
   - Use bold strokes (`stroke-width="10"` to `13`) so lines stay crisp at `16x16` pixels. Use `12.5` to `13` for open letters/shapes and `10` to `10.5` for enclosed containers so internal negative space does not feel cramped.
   - Apply `stroke-linecap="round"` and `stroke-linejoin="round"` to all paths and lines.
   - For filled rectangular blocks, use generous corner radii (`rx="7"` to `9`). Eliminate all sharp 90-degree corners.

5. **Golden Ratio Composition (`0.618`)**
   - Limit the main subject to at most 1 or 2 geometric primitives.
   - Extend the main subject's visual weight toward `x/y: 64~68` on the bottom-right side so it forms a balanced diagonal rhythm with the `(81, 81)` anchor dot rather than leaving awkward empty space.

## Workflow

1. **Extract Core Metaphor**: Translate the project's domain into 1 to 2 simple geometric primitives (e.g., terminal window + prompt for infrastructure, 4-point sparkle for AI/creative tools, Bento grid blocks for UI/design showcases, or a bold geometric initial for flagship portals).
2. **Draft Coordinates**: Lay out the primitives on the `100x100` grid, verifying safe margins, stroke thickness, and clearance around `cx="81" cy="81" r="8"`.
3. **Output Clean SVG**: Provide ready-to-save `.svg` code with a unique gradient ID and briefly explain the visual metaphor.

## Reference Examples

### Flagship Lettermark (`ZJBlog`)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="zjBlogGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F6C84C" />
      <stop offset="100%" stop-color="#E2A318" />
    </linearGradient>
  </defs>
  <path d="M 22 22 H 76 L 22 74 H 56"
        fill="none" stroke="url(#zjBlogGrad)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" />
  <circle cx="81" cy="81" r="8" fill="#E2A318" />
</svg>
```

### Container + Symbol (`KVM`)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="zjKvmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F6C84C" />
      <stop offset="100%" stop-color="#E2A318" />
    </linearGradient>
  </defs>
  <path d="M 78 55 V 27 A 11 11 0 0 0 67 16 H 26 A 11 11 0 0 0 15 27 V 63 A 11 11 0 0 0 26 74 H 60"
        fill="none" stroke="url(#zjKvmGrad)" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 32 37 L 45 45 L 32 53"
        fill="none" stroke="url(#zjKvmGrad)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
  <circle cx="81" cy="81" r="8" fill="#E2A318" />
</svg>
```

### Bento Layout (`Design`)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="zjDesignGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F6C84C" />
      <stop offset="100%" stop-color="#E2A318" />
    </linearGradient>
  </defs>
  <rect x="18" y="18" width="42" height="64" rx="8" fill="url(#zjDesignGrad)" />
  <rect x="70" y="18" width="14" height="44" rx="7" fill="url(#zjDesignGrad)" />
  <circle cx="81" cy="81" r="8" fill="#E2A318" />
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

- **Duplicate Gradient IDs**: Always assign a project-specific `id` to `<linearGradient>` (such as `zjMonitorGrad` instead of a generic `grad`). If multiple SVGs are inlined on the same page with identical gradient IDs, browsers may fail to render gradients properly.
- **Over-crowded Interiors**: Enclosed shapes (like terminal boxes or frames) look bloated if drawn with `stroke-width="13"`. Drop enclosed frame strokes down to `10` or `10.5` to preserve clean negative space.
- **Excessive Detail**: Never add more than 2 distinct shapes or thin internal lines; anything thinner than `9` units blurs into noise at `16x16`.
