---
title: Token Reference
tags:
  - design
  - reference
---

# Token Reference

[macos/tokens.json](../macos/tokens.json) holds the design tokens for macOS Liquid Glass. The
file is the source of truth for the values below; this note explains its structure and where the
specifications use each group.

## Format

The file is a nested JSON object. Each token is an object with a `$value` and a `$type`, and the
file has a top-level `$description`. It follows the
[Design Tokens format 2025.10](https://www.designtokens.org/tr/2025.10/format/):

| Type | Value |
| --- | --- |
| `dimension` | `{ "value": 12, "unit": "px" }` |
| `duration` | `{ "value": 120, "unit": "ms" }` |
| `cubicBezier` | The four numbers of the curve |
| `fontFamily` | A list of names, the preferred one first |
| `shadow` | A list of layers, each with `color`, `offsetX`, `offsetY`, `blur`, `spread` and `inset` |
| `color` | A string: `#RRGGBB`, or `rgba(r, g, b, a)` |
| `string` | Used only in `meta` |

The last two rows differ from the format. It writes a color as an object with a color space and
components, and it has no `string` type. A strict tool needs both converted or left out.

`node scripts/check.mjs` checks the values, the token names in the specifications and the links.

The file describes itself as "macOS only, Light Mode". There is no dark mode token set.

## Naming in the specifications

The specifications usually drop the `color.` prefix: `glass.80` means `color.glass.80`,
`ink.muted` means `color.ink.muted`, and `border.hairline` means `color.border.hairline`. Tokens
outside the `color` group are written with their full path, for example `blur.lg` or
`shadow.overlay`.

## Groups

### meta

| Token | Value |
| --- | --- |
| `meta.platform` | `macos` |
| `meta.style` | `liquid-glass` |
| `meta.version` | `1.0.0` |

### color

| Group | Tokens | Purpose |
| --- | --- | --- |
| `color.canvas` | `base`, `elevated` | Opaque background colors |
| `color.ink` | `primary`, `secondary`, `muted`, `destructive`, `positive` | Text and glyph colors |
| `color.glass` | `20`, `40`, `65`, `80` | White glass fills at the four opacity tiers |
| `color.glass` | `pressed`, `destructiveTint`, `destructivePressed`, `tooltipDark` | State and special-purpose fills |
| `color.border` | `hairline`, `subtle`, `specular`, `destructive` | Borders, dividers and the top highlight |
| `color.prism` | `cyan`, `lavender`, `blush` | The three stops of the prismatic spectrum |
| `color.trafficLight` | `close`, `minimize`, `zoom`, `inactive` | Window buttons |
| `color.reduceTransparency` | `alabaster`, `white`, `border` | Opaque surfaces and border under Reduce Transparency |

The glass tiers, ink colors and prism stops are explained in
[[DESIGN#2. Glass Opacity Tiers]] and [[DESIGN#3. Color & Ink Discipline]]. The traffic light
colors are used in [[03-windows-navigation#1. Window Chrome & Toolbars]].

### blur

`blur.sm` 12px, `blur.md` 16px, `blur.lg` 22px, `blur.xl` 28px. These are the backdrop blur
values that the foundations pair with the glass tiers 20, 40, 65 and 80, in that order.

### radius

`radius.xs` 5px, `radius.sm` 8px, `radius.md` 12px, `radius.panel` 14px (the data table card and
the command palette), `radius.lg` 16px, `radius.pill` 9999px. See
[[DESIGN#5. Geometry & Spacing (macOS HIG)]].

### spacing

`spacing.1` to `spacing.6`: 4px, 8px, 12px, 16px, 20px, 24px, a 4px step.

### size

| Token | Value |
| --- | --- |
| `size.controlHeight` | 30px, also the side of an icon toolbar button |
| `size.selectionControl` | 16px, the side of a checkbox or radio button |
| `size.rotaryDial` | 36px |
| `size.toolbarHeight` | 52px |
| `size.titlebarCompactHeight` | 44px |
| `size.sidebarWidth` | 240px |

### typography

`typography.fontUi` (SF Pro with system fallbacks), `typography.fontMono` (SF Mono with
monospace fallbacks), and three sizes: `control` 13px, `caption` 11px, `sheetTitle` 15px. Font
weights and letter spacing are given only in [[DESIGN#4. Typography (macOS Native)]].

### shadow

| Token | Use |
| --- | --- |
| `shadow.control` | Resting control shadow with an inset top highlight |
| `shadow.prismRim` | Lavender outline with a cyan glow, for the prismatic rim |
| `shadow.overlay` | Menus, the command palette and other floating panels |

### motion

`motion.fast` 90ms, `motion.standard` 120ms, `motion.overlay` 160ms. They match the press, hover
and focus, and menu and popover timings in [[DESIGN#6. Motion & Feedback]]. `motion.reduced` 100ms is the
cross-fade under Reduce Motion. `motion.easing` is the curve `cubic-bezier(0.2, 0.8, 0.2, 1)` of the
hover and focus fade.

## Values without a token

These values stay in the specification text. Each is a range, a font attribute, or a number that
belongs to one state of one control, so a name would not be reused.

| Value | Where | Why it has no token |
| --- | --- | --- |
| `5px–6px` compact radius, `28px–32px` control height | [[DESIGN#5. Geometry & Spacing (macOS HIG)]] | Ranges. `radius.xs` (5px) and `size.controlHeight` (30px) are the values to build with. |
| Font weights, letter spacing, tabular numerals | [[DESIGN#4. Typography (macOS Native)]] | Attributes of a text style, next to the three size tokens |
| `scale(0.985)` on press, `scale(0.97 → 1)` on reveal | [[DESIGN#6. Motion & Feedback]] | One transform each, described with the motion it belongs to |
| `45%` label and `40%` opacity of disabled buttons | [[01-buttons-and-selection#1. Push Buttons]] | One state of one variant each |
