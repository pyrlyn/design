---
title: 04 — Menus, Overlays & Dialogs
tags:
  - design
  - spec
---

# 04 — Menus, Overlays & Dialogs (macOS Liquid Glass)

> **Scope:** macOS desktop only (`v1.0`).

![Menus, Overlays & Dialogs](../assets/04-menus-overlays-dialogs.jpg)

## 1. Context & Menubar Menus

- **Surface**: Floating `glass.80` container (`radius.md`, `12px`, `blur.xl`, `shadow.overlay`).
- **Layout**: Grouped items separated by `1px` `border.hairline` dividers; right-aligned macOS keyboard shortcuts (`⌘Z`, `⇧⌘Z`, `⌘C`, `⌘D`, `⇧⌘E`, `⌘⌫`) in `ink.secondary`; submenu chevron (`>`).
- **Hover / Active Row**: Translucent frosted highlight framed by a delicate prismatic rim glow (`Copy Style`).
- **Destructive Action**: Separated at bottom with `ink.destructive` label and shortcut (`Delete ⌘⌫`).

## 2. Spotlight / Command Palette (`⌘K`)

- **Surface**: Wide floating `glass.80` panel (`radius.panel`, `14px`, `shadow.overlay`) with faint prismatic edge reflection.
- **Search Header**: Magnifying glass icon, full-width input, and trailing `⌘K` frosted keycap.
- **Results**: Categorized uppercase sections (`Quick Actions`, `Components`), icon + label rows, right-aligned type metadata or shortcut keycaps (`↵`, `⌘1`, `⌘2`), and a luminous prismatic-rim active row (`Create Component`).

## 3. Modal Alert Sheet & Inspector Popover

- **Modal Alert Sheet**:
  - Compact `glass.80` sheet (`radius.lg`, `16px`) featuring a translucent faceted prism icon, bold title (`Save Changes?`), concise body text, and two equal-width bottom actions: standard frosted `Cancel` + prismatic-rim `Save`.
- **Inspector Popover**:
  - Floating `glass.80` container with a top directional beak arrow, housing compact controls such as `Opacity (84%)` prismatic slider and `Glass Blur` toggle.

## 4. Notifications, Tooltips & Chips

- **Notification Toast**: Frosted `glass.80` banner (`radius.md`, `12px`) with leading status check icon, title (`Changes Saved`), metadata subtitle (`Build Succeeded • now • View`).
- **Tooltip**: High-contrast dark smoked glass capsule (`glass.tooltipDark`, `radius.sm`, `8px`) displaying label and shortcut (`Copy Token ⌘C`).
- **Avatar & Utility Chips**: Capsule frosted pills (`glass.65` / `glass.80`) for people chips (`Elena V.`, `Marcus L.`), token badges (`Tokens`, `v1.4`), and subtle prismatic-rim status confirmations (`✓ Synced`).

## Related

- Foundations: [[DESIGN|Design Foundations]]
- Token values: [[Token Reference]]
- Vault index: [[Home]]
