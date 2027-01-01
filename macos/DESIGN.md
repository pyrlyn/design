---
title: macOS Liquid Glass — Design Foundations
tags:
  - design
  - spec
---

# macOS Liquid Glass — Design Foundations (`v1.0`)

> **Platform constraint:** Everything in this specification is **macOS-only**. Controls on iOS, web, Windows, or Linux must follow their own platform design specs.

## 1. Visual Philosophy

Liquid Glass treats UI surfaces as thin, precision-ground optical glass hovering over a calm, luminous macOS desktop canvas.

1. **Monochrome crystal first** — Surfaces remain neutral white/ice-clear glass (`rgba(255, 255, 255, 0.20–0.85)`) with crisp dark charcoal text (`#14171F`). Never paint buttons with heavy saturated fills.
2. **Prismatic refraction as signal** — Subtle chromatic dispersion (`#7CE8F4` cyan → `#B8A4FF` lavender → `#F6B6D8` blush) appears strictly to signal interactivity and focus:
   - `Hover` & `Pressed` rims on buttons and icon controls
   - `Focused` bottom/perimeter shimmer on text inputs
   - `Selected` row/item edge highlight in sidebars, menus, Spotlight, and tables
   - Active tracks on toggles, sliders, and progress indicators
3. **Calm elevation** — Depth is expressed through frosted backdrop blur (`12px–28px`), 1px top specular highlights, and whisper-soft ambient shadows rather than heavy drop shadows.

## 2. Glass Opacity Tiers

| Token | Fill Opacity | Backdrop Blur | Typical Use |
|---|---:|---:|---|
| `glass.20` | `20%` | `12px` | Subtle recessed tracks, disabled fills, table dividers |
| `glass.40` | `40%` | `16px` | Inactive tabs, secondary input wells, hover backdrops |
| `glass.65` | `65%` | `22px` | Floating sidebars, toolbars, cards, pop-up menus |
| `glass.80` | `80%` | `28px` | Modal alert sheets, Spotlight (`⌘K`), inspector popovers |

## 3. Color & Ink Discipline

- **Primary Ink**: `#14171F` (high contrast on all glass tiers)
- **Secondary Ink**: `#5A6270` (subtitles, timestamps, inactive tabs, metadata)
- **Muted / Disabled Ink**: `#9AA2B1`
- **Destructive Ink**: `#C83E4D` paired with subtle rose-tinted glass (`rgba(244, 140, 152, 0.14–0.28)`) — never harsh flat neon red
- **Prismatic Spectrum Stops**:
  - Cyan: `#7CE8F4`
  - Lavender: `#B8A4FF`
  - Blush: `#F6B6D8`

## 4. Typography (macOS Native)

- **Primary UI font**: `SF Pro` (`-apple-system, BlinkMacSystemFont, sans-serif`)
- **Monospace / Shortcuts / Metrics**: `SF Mono` (tabular numerals `tnum` required for tables, counters, timestamps, and percentages)
- **Scale**:
  - Window / Sheet Title: `15px` Semibold (`-0.01em`)
  - Section Header: `11px` Semibold uppercase (`+0.05em`, `#5A6270`)
  - Control Label / Body: `13px` Regular / Medium (standard macOS desktop density)
  - Caption / Shortcut Cap: `11px` Regular (`#5A6270`)

## 5. Geometry & Spacing (macOS HIG)

- **Base grid**: `4px` micro-step / `8px` layout rhythm
- **Corner radii**:
  - Compact controls (checkboxes, small tags): `5px–6px`, `radius.xs` (`5px`) in every control specified so far
  - Standard macOS buttons, inputs, pop-ups: `radius.sm` (`8px`)
  - Pill actions, toggles, search fields, segmented controls: `radius.pill` (`9999px`, full capsule)
  - Menus, popovers, cards: `radius.md` (`12px`); the data table card and the command palette: `radius.panel` (`14px`)
  - Floating sidebars & windows: `radius.lg` (`16px`)
- **Standard macOS heights**:
  - Regular button / text input / pop-up: `28px–32px`; the token `size.controlHeight` (`30px`) is the middle
  - Unified toolbar: `size.toolbarHeight` (`52px`)
  - Inactive/compact titlebar: `size.titlebarCompactHeight` (`44px`)
  - Floating sidebar width: `size.sidebarWidth` (`240px`)

## 6. Motion & Feedback

- **Hover / Focus fade**: `motion.standard` (`120ms`) with `motion.easing` (`cubic-bezier(0.2, 0.8, 0.2, 1)`)
- **Press compression**: `motion.fast` (`90ms`), subtle `scale(0.985)` + deepened rim shadow
- **Menu / Popover reveal**: `motion.overlay` (`160ms`), `opacity 0 → 1` + `scale(0.97 → 1)`
- **Respect macOS accessibility**:
  - When **Reduce Transparency** is enabled, promote `glass.40–80` surfaces to opaque alabaster (`reduceTransparency.alabaster`, `#F4F6FA`, or `reduceTransparency.white`, `#FFFFFF`) with crisp `reduceTransparency.border` (`#D5DBE5`) borders while preserving prismatic focus rings.
  - When **Reduce Motion** is enabled, replace scale/shimmer transitions with instant cross-fades (`motion.reduced`, `100ms`).

## Related

- Control specifications: [[01-buttons-and-selection|Buttons & Selection Controls]], [[02-inputs-sliders-pickers|Inputs, Sliders & Pickers]], [[03-windows-navigation|Windows, Sidebars & Navigation]], [[04-menus-overlays-dialogs|Menus, Overlays & Dialogs]]
- Token values: [[Token Reference]]
- Vault index: [[Home]]
