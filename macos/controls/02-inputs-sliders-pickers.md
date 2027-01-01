---
title: 02 — Inputs, Sliders & Pickers
tags:
  - design
  - spec
---

# 02 — Inputs, Sliders & Pickers (macOS Liquid Glass)

> **Scope:** macOS desktop only (`v1.0`).

![Inputs, Sliders & Pickers](../assets/02-inputs-sliders-pickers.jpg)

## 1. Text Inputs & Search

- **Default**: Recessed frosted glass well (`glass.40`), `radius.sm` (`8px`) radius, `border.subtle`, placeholder in `ink.secondary`.
- **Focused**: Crisp perimeter border with delicate pastel cyan → lavender → blush prismatic shimmer along the bottom edge and crisp dark caret.
- **Error**: `border.destructive` with faint rose inner tint and inline `11px` error caption below (`ink.destructive`).
- **Disabled**: `glass.20`, `ink.muted`, no focus ring.
- **Search Field**: Frosted glass input with leading magnifying glass icon and trailing keyboard shortcut cap (`⌘K`) in `glass.40`.
- **Password / Secure**: Standard text field with masked dots and trailing visibility eye icon.

## 2. Pop-Up Buttons & Combo Box

- **Pop-Up Button**: Frosted glass control (`glass.65`, `radius.sm`, `8px`) with trailing macOS double-chevron (`⌃⌄`).
- **Combo Box**: Editable frosted glass field paired with a divided trailing dropdown chevron (`⌄`).
- **Open Dropdown Menu**: Floating `glass.80` menu (`radius.md`, `12px`, `shadow.overlay`). Active/selected row displays a leading checkmark (`✓`) and a translucent frosted pill framed by a delicate prismatic rim glow.

## 3. Sliders & Steppers

- **Continuous Slider**: Thin frosted rail with pastel cyan → lavender → blush active fill and a circular convex white glass thumb.
- **Discrete Tick-Marked Slider**: Same optical track with crisp bottom tick marks (`0%`, `25%`, `50%`, `75%`, `100%`).
- **Range Slider**: Dual circular glass thumbs spanning a translucent prismatic active segment.
- **Stepper**: Compact frosted numeric capsule (`- | 140 px | +`) with tabular numbers (`tnum`).
- **Rotary Dial**: Circular frosted glass knob (`size.rotaryDial`, `36×36px`) with recessed indicator dimple and crisp degree readout (`45°`).

## 4. Progress, Opacity Tokens & Date/Time

- **Linear Progress**: Frosted track filled with translucent cyan → lavender → blush bar + right-aligned tabular percentage (`68%`).
- **Indeterminate Loader**: Frosted track with animated soft prismatic light shimmer + native macOS circular activity spinner (`Syncing...`).
- **Glass Opacity Tokens**: Reference swatches documenting the four core glass tiers (`20%`, `40%`, `65%`, `80%`).
- **Date & Time Picker**: Compact frosted glass capsule combining calendar icon, formatted date, and tabular time (`Oct 24, 2026 • 09:41 AM`).

## Related

- Foundations: [[DESIGN|Design Foundations]]
- Token values: [[Token Reference]]
- Vault index: [[Home]]
