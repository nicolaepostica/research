# Research sources

Repositories and docs surveyed for Claude Code skills, agents, and related tooling.
Full audit: [SECURITY_AUDIT_REPORT.md](./SECURITY_AUDIT_REPORT.md) — clones in [`repos/`](./repos/).

## Claude Code skills & plugins

| Repo | Purpose | Risk |
|---|---|---|
| [emilkowalski/skill](https://github.com/emilkowalski/skill) | Emil Kowalski's design-engineering skill (UI polish, animations) | Low |
| [obra/superpowers](https://github.com/obra/superpowers) | TDD/debugging/planning methodology plugin (14 skills, 3 commands) | Low |
| [supabase/agent-skills](https://github.com/supabase/agent-skills) | Official Supabase reference skills | Low |
| [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) | Mega-plugin — 183 skills, 48 agents, 79 commands, 26 hooks | Low |
| [199-biotechnologies/claude-deep-research-skill](https://github.com/199-biotechnologies/claude-deep-research-skill) | Citation-backed multi-source research skill | Low |
| [leonxlnx/taste-skill](https://github.com/leonxlnx/taste-skill) | 9 design-bias-override skills for frontend generation | Low |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 18 design skills + anti-pattern detector, served via website | Medium |
| [gsd-build/get-shit-done](https://github.com/gsd-build/get-shit-done) | Spec-driven dev system — 33 agents, 11 always-on hooks | Medium-High |

## Utilities & CLIs

| Repo | Purpose | Risk |
|---|---|---|
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | Persistent compressed memory for Claude Code, local worker on :37777 | Medium |
| [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) | Rust-native browser automation CLI for AI agents | Medium-High |
| [garrytan/gstack](https://github.com/garrytan/gstack) | 23-role Claude skill pack + compiled browser/design binaries | Medium |
| [teng-lin/notebooklm-py](https://github.com/teng-lin/notebooklm-py) | Unofficial Python client for Google NotebookLM RPC APIs | Low |

## Code graphs & code-review

| Repo | Purpose | Risk |
|---|---|---|
| [colbymchenry/codegraph](https://github.com/colbymchenry/codegraph) | Local SQLite + tree-sitter code graph exposed via MCP | Low |
| [abhigyanpatwari/GitNexus](https://github.com/abhigyanpatwari/GitNexus) | Multi-language knowledge graph on LadybugDB — ⚠ Cypher injection in filePath handling | Medium |
| [tirth8205/code-review-graph](https://github.com/tirth8205/code-review-graph) | Incremental review graph (Python + FastMCP + SQLite/FTS5) | Low |

## Applications

| Repo | Purpose | Risk |
|---|---|---|
| [666ghj/MiroFish](https://github.com/666ghj/MiroFish) | Swarm-intelligence simulation (OASIS + Zep) — ⚠ CORS `*`, no auth, root Docker | Medium-High |

## Docs (not cloned)

- [claude.com/plugins/frontend-design](https://claude.com/plugins/frontend-design) — Claude Code frontend-design plugin docs
- [code.claude.com/docs/en/code-review](https://code.claude.com/docs/en/code-review) — official code-review skill docs
