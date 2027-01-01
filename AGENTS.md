# AGENTS.md

Before changes, read the current
[Pyrlyn organization policy](https://github.com/pyrlyn/.github/blob/main/docs/Home.md),
including the Markdown filename rule. Apply only
[engineering profiles](https://github.com/pyrlyn/.github/blob/main/docs/profiles/index.md)
relevant to this repository.

Follow more-specific project and nested agent instructions without silently waiving
mandatory organization safety or owner-approval rules. If applicable instructions conflict
or the canonical policy is unavailable for a policy-sensitive change, ask the maintainer.

If an AGENTS.md or CLAUDE.md exists higher in the tree, follow it too; on conflict, ask the creator.

## What this repo is

Platform-specific UI design system documentation for Pyrlyn: written specifications, design
tokens and visual reference sheets. One platform is published, macOS Liquid Glass `v1.0`, under
`macos/`. There is no product code and no build. `node scripts/check.mjs` checks the tokens, the
token names in the notes and the links; CI runs it (`.github/workflows/check.yml`).

| Path | Role |
| --- | --- |
| `macos/DESIGN.md` | Design foundations for macOS Liquid Glass |
| `macos/controls/` | Control specifications |
| `macos/tokens.json` | Design tokens (light mode) |
| `macos/assets/` | Visual reference sheets |
| `docs/` | Vault notes, starting from `docs/Home.md` |
| `scripts/` | The check and its tests (Node, no dependencies) |

## Documentation

The repository root is the Obsidian vault (`.obsidian/`); notes live in `docs/` and start
from `docs/Home.md`. This vault uses internal wiki-links and embeds; use
Markdown links for external URLs and source files.
Follow the [organization Markdown vault rules](https://github.com/pyrlyn/.github/blob/main/docs/markdown-vault.md).
