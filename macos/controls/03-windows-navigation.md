---
title: 03 — Windows, Sidebars & Navigation
tags:
  - design
  - spec
---

# 03 — Windows, Sidebars & Navigation (macOS Liquid Glass)

> **Scope:** macOS desktop only (`v1.0`).

![Windows, Sidebars & Navigation](../assets/03-windows-navigation.jpg)

## 1. Window Chrome & Toolbars

- **Active Unified Toolbar (`size.toolbarHeight`, `52px`)**:
  - Floating frosted glass bar (`glass.65`, `radius.md`, `12px`) with native macOS traffic lights (`#FF5F57`, `#FEBC2E`, `#28C840`).
  - Back/Forward segmented glass pill (`< >`), window title (`SF Pro Semibold`), view-switcher icon group, frosted Search field, and a crystalline primary action button (`Export`) accented by a subtle prismatic rim glow.
- **Inactive Window Titlebar (`size.titlebarCompactHeight`, `44px`)**:
  - Muted `glass.40` surface, desaturated gray traffic lights (`#D2D6DF`), and `ink.secondary` centered title.
- **Document Tab Bar**:
  - Frosted recessed tab strip with an elevated `glass.80` active tab (close `×` on hover/active), muted inactive tabs, and trailing `+` button.
- **Path Control (Breadcrumbs)**:
  - Compact frosted capsule (`Workspace › Projects › Prisma Core`) with leading folder glyph and emphasized current segment in `ink.primary`.

## 2. Floating Liquid Glass Sidebar

- **Geometry**: Detached `size.sidebarWidth` (`240px`) rounded frosted container (`glass.65`, `radius.lg`, `16px`, `blur.lg`).
- **Structure**: Collapsible section headers (`Favorites`, `Libraries`) with right-aligned disclosure chevrons, crisp monochrome SF-style icons, and subtle rounded count pills (`12`, `4`, `8`).
- **Active Item**: Elevated frosted pill framed by a delicate cyan-lavender-blush prismatic rim glow (`Prisma Core`).

## 3. Frosted Data Table & List View

- **Container**: Translucent `glass.65` card (`radius.panel`, `14px`) with hairline horizontal row separators (`border.hairline`).
- **Header**: Sortable column headers (`Name`, `Status`, `Modified`) with subtle sort chevron (`⌃`).
- **Row States**:
  - `Selected`: Elevated frosted row with a crisp iridescent cyan-lavender rim highlight (`LiquidGlassToolbar.swift`).
  - `Hover`: Subtle `glass.40` row tint.
- **Status Pills**: Muted frosted badges (`Verified`, `Active`, `Review`) maintaining calm contrast without breaking monochrome discipline.
- **Status Bar**: Compact bottom summary strip (`12 items • Synced`) in `11px` `ink.secondary`.

## Related

- Foundations: [[DESIGN|Design Foundations]]
- Token values: [[Token Reference]]
- Vault index: [[Home]]
