---
title: Remaining work
tags:
  - design
  - plan
---

# Remaining work

As of 2026-12-31 one platform is published: macOS Liquid Glass v1.0, light mode only. Its foundations,
four control specifications, tokens and reference sheets are complete for that scope, and every token
name used in the specifications exists in `macos/tokens.json`. The repository has no open issues and no
open pull requests.

## P2: planned scope

- [ ] **Add the dark mode of macOS Liquid Glass.** The token file is light mode only. Done when
  `macos/tokens.json` holds a dark value for every color, glass and shadow token, and the foundations
  and control specifications say how dark mode looks. Source: [macos/tokens.json](../macos/tokens.json),
  [[Token Reference]].
- [ ] **Give the remaining fixed values a token.** Some radii, control sizes, the easing curve and the
  opaque colors for Reduce Transparency are written as plain values in the specifications. Done when each
  has a token, or is listed as fixed on purpose. Source:
  [[Token Reference#Values without a token|Values without a token]].
- [ ] **Decide which platform comes next.** The README says that iOS, web, Windows and Linux will get
  their own folders, and none exists yet. Done when the owner has set the order and the first of them has
  a scope. Source: [README.md](../README.md), [[Overview]].

## P3: polish

- [ ] **Align the token file with the DTCG format.** The README calls the tokens W3C DTCG, but shadows
  are CSS strings and dimensions and durations are plain strings. Done when the file uses the types of the
  format, or the README names the difference. Source: [macos/tokens.json](../macos/tokens.json).
- [ ] **Check tokens and links automatically.** Nothing checks that a token named in a specification
  exists or that a link in the vault resolves. Done when a small check runs on pull requests. Depends on
  the format decision above.

## In progress

- Nothing. No pull request is open.
