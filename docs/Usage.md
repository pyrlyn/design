---
title: Usage
tags:
  - design
  - guide
---

# Usage

Nothing in this repository is built, installed or published as a package. It is used by reading
the specifications and by reading values from the token file.

## Reading order

1. [macos/README.md](../macos/README.md) for the design direction and the document index.
2. [[DESIGN|Design Foundations]] for the rules every control follows.
3. The control specification for the control at hand:
   [[01-buttons-and-selection]], [[02-inputs-sliders-pickers]], [[03-windows-navigation]] or
   [[04-menus-overlays-dialogs]]. Each starts with its reference sheet from
   [macos/assets/](../macos/assets).

## Reading a control specification

Each control is described per state. A state lists the glass tier, border, ink and effect to
apply, using token names where a token exists. For example, the secondary push button in
[[01-buttons-and-selection#1. Push Buttons]] is `glass.65` with `border.hairline` by default,
`glass.pressed` when pressed, and `glass.20` with `ink.muted` when disabled.

Look the names up in [macos/tokens.json](../macos/tokens.json). Short names such as `glass.65`
live under `color`; [[Token Reference#Naming in the specifications]] gives the mapping and
[[Token Reference#Values without a token]] lists what has to be taken from the text.

## Using the tokens

Read `macos/tokens.json` directly. Each leaf object carries the value in `$value` and its kind
in `$type`; the path of keys is the token name. The repository ships no script or generated
output that converts the tokens to another format. Dimensions, durations and shadows are
structured values, described in [[Token Reference#Format]].

## Platform limits

> [!warning]
> The specifications and tokens are for macOS desktop applications only. They state that they
> must not be reused for iOS, web or other desktop platforms.

When implementing, also apply the accessibility rules in [[DESIGN#6. Motion & Feedback]] for the
Reduce Transparency and Reduce Motion settings.
