---
title: 01 — Buttons & Selection Controls
tags:
  - design
  - spec
---

# 01 — Buttons & Selection Controls (macOS Liquid Glass)

> **Scope:** macOS desktop only (`v1.0`).

![Buttons & Selection Controls](../assets/01-buttons-and-selection.jpg)

## 1. Push Buttons

All buttons remain crystalline frosted glass with dark charcoal labels (`color.ink.primary`) — no solid color fills.

| Variant | Radius | Default | Hover | Pressed | Disabled |
|---|---|---|---|---|---|
| **Primary** | `8px` | `glass.80`, crisp hairline border, soft specular top edge | Delicate cyan→lavender prismatic outer rim glow | Slightly deepened frosted tint + stronger prismatic rim | `glass.20`, `ink.muted`, no shadow |
| **Secondary** | `8px` | `glass.65`, `border.hairline` | Subtle cyan→lavender rim refraction | Cool frosted tint (`glass.pressed`) | `glass.20`, `ink.muted` |
| **Pill Action** | `9999px` | Full capsule `glass.80` | Iridescent bottom/perimeter rim shimmer | Deepened frosted glass + crisp edge | `glass.20`, `ink.muted` |
| **Destructive** | `8px` | `glass.destructiveTint`, `border.destructive`, `ink.destructive` | Softened rose-glass glow | `glass.destructivePressed`, deeper rose border | `glass.20`, muted rose label (`45%`) |
| **Icon Toolbar** | `8px` | `30×30px` frosted glass square | Soft prismatic halo around perimeter | `glass.pressed` | `40%` opacity |

## 2. Toggle Switches

- **Off**: Frosted neutral glass track (`glass.40`) + elevated white glass circular thumb.
- **On**: Translucent pastel cyan → lavender prismatic track + white glass thumb with subtle iridescent specular rim.
- **Hover**: Outer soft prismatic glow ring around the pill track.
- **Disabled**: `glass.20` track, flat low-contrast thumb, non-interactive.

## 3. Checkboxes & Radio Buttons

- **Checkboxes** (`16×16px`, radius `5px`):
  - `Unchecked`: Clear frosted well with `border.subtle`.
  - `Checked`: Soft pastel lavender-cyan frosted glass fill + crisp dark/white checkmark.
  - `Indeterminate`: Same frosted prismatic fill with centered horizontal dash (`-`).
  - `Disabled`: `glass.20`, muted border.
- **Radio Buttons** (`16×16px`, circle):
  - `Unselected`: Clear frosted ring.
  - `Selected`: Frosted glass circle with soft pastel lavender-indigo inner dot.
  - `Hover`: Subtle concentric prismatic halo.
  - `Disabled`: `glass.20`, low-contrast ring.

## 4. Segmented Controls

- **Track**: Recessed frosted glass rail (`glass.40`, `border.hairline`, subtle vertical dividers between inactive segments).
- **Active Segment**: Floating elevated `glass.80` pill with crisp specular top edge and subtle drop shadow.
- Supports both **Text** (`Overview / Tokens / Motion`) and **Icon + Label** (`List / Grid / Columns`) macOS toolbar patterns.

## Related

- Foundations: [[DESIGN|Design Foundations]]
- Token values: [[Token Reference]]
- Vault index: [[Home]]
