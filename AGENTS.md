# AGENTS.md

If an AGENTS.md or CLAUDE.md exists higher in the tree, follow it too; on conflict, ask the creator.

## What this repo is

Platform-specific UI design system documentation for Pyrlyn: written specifications, design
tokens and visual reference sheets. One platform is published, macOS Liquid Glass `v1.0`, under
`macos/`. The repository has no code, build or CI.

| Path | Role |
| --- | --- |
| `macos/DESIGN.md` | Design foundations for macOS Liquid Glass |
| `macos/controls/` | Control specifications |
| `macos/tokens.json` | Design tokens (light mode) |
| `macos/assets/` | Visual reference sheets |
| `docs/` | Vault notes, starting from `docs/Home.md` |

## Documentation

Docs and specs are kept in Obsidian format. The repository root is the vault (`.obsidian/`);
notes live in `docs/` and start from `docs/Home.md`.

- Every note starts with YAML frontmatter: `title` and `tags` (the repository name plus the note
  type: `moc`, `overview`, `architecture`, `module`, `guide`, `reference`, `spec`, `research` or
  `adr`).
- Link notes with wiki-links (`[[Note]]`, `[[Note#Heading]]`, `[[Note|text]]`) and embed with
  `![[file]]`. Use Markdown links only for URLs and for source files and folders.
- Every new note is linked from `docs/Home.md` or from a note it links to. No orphan notes and no
  broken wiki-links.
- `README.md`, `AGENTS.md`, `CONTRIBUTING.md`, the changelog and the plan files stay plain GitHub
  Markdown.
- A change that alters behavior a note describes updates that note in the same pull request.
