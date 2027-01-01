---
title: Architecture
tags:
  - design
  - architecture
---

# Architecture

The repository is organized by platform. Each platform gets a top-level directory; today there
is one, [macos/](../macos). Inside a platform directory the material is layered: foundations
define the rules, tokens give those rules named values, control specifications apply both to
concrete controls, and reference sheets show the result.

```mermaid
flowchart TD
    F["Design Foundations<br/>macos/DESIGN.md"]
    T["Design tokens<br/>macos/tokens.json"]
    C["Control specifications<br/>macos/controls/*.md"]
    A["Reference sheets<br/>macos/assets/*.jpg"]
    R["Entry point<br/>macos/README.md"]

    F -->|"named values"| T
    F -->|"rules"| C
    T -->|"token names"| C
    A -->|"embedded in"| C
    R --> F
    R --> T
    R --> C
```

## Layers

### Foundations

[[DESIGN|Design Foundations]] states the rules of the Liquid Glass style: neutral glass
surfaces, the prismatic cyan / lavender / blush spectrum reserved for interactive feedback, four
glass opacity tiers with a backdrop blur each, ink colors, typography, corner radii, standard
heights, motion timings, and the behavior under the macOS Reduce Transparency and Reduce Motion
settings.

### Tokens

[macos/tokens.json](../macos/tokens.json) gives named values for colors, blur, radii, spacing,
sizes, typography, shadows and motion. [[Token Reference]] lists every group.

### Control specifications

The four documents in [macos/controls/](../macos/controls) describe controls state by state
(default, hover, pressed, focused, selected, disabled and so on). They refer to tokens by short
name, for example `glass.80`, `ink.muted` or `shadow.overlay`, with the pixel value next to a
radius or size token. The few values without a token are listed in [[Token Reference]].

| Document | Controls |
| --- | --- |
| [[01-buttons-and-selection]] | Push buttons, toggle switches, checkboxes, radio buttons, segmented controls |
| [[02-inputs-sliders-pickers]] | Text inputs, search, pop-up buttons, combo box, sliders, stepper, rotary dial, progress, date and time picker |
| [[03-windows-navigation]] | Toolbar, inactive titlebar, document tabs, path control, floating sidebar, data table |
| [[04-menus-overlays-dialogs]] | Context and menubar menus, command palette, alert sheet, inspector popover, notifications, tooltips, chips |

### Reference sheets

[macos/assets/](../macos/assets) holds one JPEG per control specification, with the same file
name stem, plus `00-showcase-liquid-glass.jpg`, which the macOS README embeds. Each control
specification embeds its sheet at the top.

## Design decisions stated in the specifications

- **Platforms do not share control specifications.** The root README and every macOS document
  carry a scope notice: the controls, geometry, shortcuts and window chrome apply to macOS only,
  because other platforms have different native conventions.
- **Color signals interaction, not hierarchy.** Buttons are never filled with saturated color;
  the prismatic spectrum appears only for hover, pressed, focused and selected states and for
  active tracks.
- **Depth comes from blur and thin highlights.** Elevation uses backdrop blur, a 1px specular
  top edge and soft ambient shadows instead of heavy drop shadows.
- **Accessibility settings change the material.** With Reduce Transparency the translucent tiers
  become opaque surfaces with solid borders; with Reduce Motion, scale and shimmer transitions
  become cross-fades.
