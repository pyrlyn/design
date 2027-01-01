<h1><picture><source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg"><img src="assets/logo.svg" width="32" height="32" align="absmiddle" alt=""></picture> Pyrlyn Design</h1>

Platform-specific UI design system documentation, visual specifications, and design tokens for [github.com/pyrlyn](https://github.com/pyrlyn).

> **Scope notice — macOS only (v1.0)**
> Every control specification, token set, and visual reference currently published in this repository targets **macOS exclusively**. Other platforms (iOS, web, Windows, Linux) have different native ergonomics, chrome, and interaction models and will receive their own dedicated top-level directories rather than sharing macOS control specs.

## Relationship to `@pyrlyn/brand`

- [`pyrlyn/brand`](https://github.com/pyrlyn/brand) owns company identity, logos, shared web tokens, and product brand packs.
- **`pyrlyn/design`** owns platform-native UI system specifications, component anatomy, interaction states, and visual reference sheets.

## Platforms

| Platform | Style | Version | Status | Entry Point |
|---|---|---|---|---|
| **macOS** | Liquid Glass | `v1.0` | Active | [`macos/README.md`](macos/README.md) |

## Repository Layout

```text
macos/
  README.md                         macOS Liquid Glass overview & quick links
  DESIGN.md                         Material physics, prismatic rim rules, typography & accessibility
  tokens.json                       Design tokens for macOS Liquid Glass (light mode)
  controls/
    01-buttons-and-selection.md     Push buttons, toggles, checkboxes, radios, segmented controls
    02-inputs-sliders-pickers.md    Text fields, search, pop-ups, sliders, steppers, progress & pickers
    03-windows-navigation.md        Window chrome, toolbars, tabs, path control, sidebar & data tables
    04-menus-overlays-dialogs.md    Menus, Spotlight (⌘K), alert sheets, popovers, toasts & chips
  assets/                           High-resolution visual specification sheets
scripts/check.mjs                   Checks token values, token names in the notes, and links
```

The tokens follow the [Design Tokens (DTCG) format 2025.10](https://www.designtokens.org/tr/2025.10/format/) with two differences: colors are CSS color strings instead of color objects, and the three `meta` entries have the type `string`, which the format does not define.
