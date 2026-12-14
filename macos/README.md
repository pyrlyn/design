# Pyrlyn UI Toolkit — macOS Liquid Glass (`v1.0`)

> **Platform scope: macOS only.**
> These controls, geometry specs, keyboard shortcuts (`⌘`), window chrome patterns, and glass material rules apply **strictly to macOS desktop applications** (AppKit / SwiftUI). Do not reuse these control specs directly for iOS, web, or other desktop platforms — each platform has distinct native conventions and will be documented separately.

![macOS Liquid Glass Showcase](assets/00-showcase-liquid-glass.jpg)

## Design Direction

**Liquid Glass (`v1.0`)** pairs pure crystalline frosted white/clear glass surfaces with razor-thin **iridescent prismatic rim refraction** (cyan → lavender → blush) reserved exclusively for interactive feedback (`Hover`, `Pressed`, `Focused`, `Selected`, and active tracks).

- **No heavy solid color blocks** on primary or secondary buttons — hierarchy comes from optical clarity, specular edge highlights, and subtle prismatic dispersion.
- **High legibility** via crisp charcoal ink (`#14171F`) over luminous cool alabaster-pearl surfaces.
- **Native macOS ergonomics** aligned with Apple HIG sizing, unified toolbars, floating sidebars, and keyboard-first workflows.

## Specifications

| # | Document | Covers |
|---|---|---|
| 00 | [Design Foundations](DESIGN.md) | Material physics, opacity tiers (`20% / 40% / 65% / 80%`), prismatic rim system, typography, spacing, motion, accessibility |
| 00 | [Design Tokens](tokens.json) | W3C DTCG JSON tokens for surfaces, borders, prismatic glows, blur, radii, shadows, and typography |
| 01 | [Buttons & Selection Controls](controls/01-buttons-and-selection.md) | Push buttons (`Default / Hover / Pressed / Disabled`), toggles, checkboxes, radio buttons, segmented controls |
| 02 | [Inputs, Sliders & Pickers](controls/02-inputs-sliders-pickers.md) | Text inputs, search (`⌘K`), pop-ups, combo box, sliders, stepper, rotary dial, progress, opacity tokens, date/time |
| 03 | [Windows, Sidebars & Navigation](controls/03-windows-navigation.md) | Unified toolbar, inactive titlebar, document tabs, path control, floating sidebar, frosted data table |
| 04 | [Menus, Overlays & Dialogs](controls/04-menus-overlays-dialogs.md) | Context & menubar menus, Spotlight (`⌘K`), modal alert sheets, inspector popovers, notifications, tooltips & chips |
