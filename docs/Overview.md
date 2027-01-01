---
title: Overview
tags:
  - design
  - overview
---

# Overview

`pyrlyn/design` holds platform-specific UI design system documentation for Pyrlyn products:
written specifications, design tokens and visual reference sheets. It contains no product code and
no build; the one script, `scripts/check.mjs`, checks the tokens and the links, and CI runs it.

## Scope

The repository documents how native UI should look and behave on one platform at a time. It is
written for people who design or implement Pyrlyn application interfaces.

It is separate from [`pyrlyn/brand`](https://github.com/pyrlyn/brand). According to the root
[README.md](../README.md), `pyrlyn/brand` owns company identity, logos, shared web tokens and
product brand packs, while this repository owns platform-native UI system specifications,
component anatomy, interaction states and visual reference sheets.

## Current state

One platform is published: **macOS**, in the style named **Liquid Glass**, version `v1.0`
(`1.0.0` in the token file). It consists of:

- a foundations document, [[DESIGN|Design Foundations]];
- four control specifications: [[01-buttons-and-selection|buttons and selection]],
  [[02-inputs-sliders-pickers|inputs, sliders and pickers]],
  [[03-windows-navigation|windows and navigation]] and
  [[04-menus-overlays-dialogs|menus, overlays and dialogs]];
- one token file, [macos/tokens.json](../macos/tokens.json), described in [[Token Reference]];
- five JPEG reference sheets in [macos/assets/](../macos/assets): one showcase and one per
  control specification.

The token file describes itself as light mode only. The specifications target macOS desktop
applications (AppKit / SwiftUI) and state that they must not be reused for other platforms.

> [!note]
> The root README states that other platforms (iOS, web, Windows, Linux) will receive their own
> top-level directories instead of sharing the macOS control specifications. None exists yet.

## Related notes

- [[Architecture]] explains how the pieces relate.
- [[Usage]] explains how to read the specifications and use the tokens.
