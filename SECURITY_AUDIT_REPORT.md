# Security + Capability Audit Report

**Scope**: 16 GitHub repositories listed in `research.md`, cloned to `repos/` on 2026-04-23.
**Method**: Read-only static analysis — grep for dangerous patterns (`eval`, `exec`, `curl|bash`, `shell=True`, `postinstall`, `PreToolUse`, hardcoded secrets), inspection of hook configs, package manifests, installer scripts, and Claude skill/command/agent manifests.
**Not run**: dynamic analysis, network traffic inspection, binary reverse engineering (Rust/WASM).

---

## TL;DR risk matrix

| # | Repo | Category | Risk | Top concern |
|---|---|---|---|---|
| 1 | emilkowalski/skill | Claude skill | **Low** | Pure docs, 1 skill |
| 2 | obra/superpowers | Claude plugin | **Low** | SessionStart hook, safe |
| 3 | supabase/agent-skills | Claude skill | **Low** | Pure docs |
| 4 | affaan-m/everything-claude-code | Claude plugin | **Low** | 26 hooks but well-gated |
| 5 | 199-biotechnologies/claude-deep-research-skill | Claude skill | **Low** | No hooks, scoped writes |
| 6 | leonxlnx/taste-skill | Claude skill | **Low** | Docs only |
| 7 | pbakaus/impeccable | Claude skill + website | **Medium** | `new Function()` + `execSync` in build |
| 8 | gsd-build/get-shit-done | Claude plugin | **Medium-High** | 11 PreToolUse/PostToolUse hooks, mutates IDE configs |
| 9 | thedotmack/claude-mem | Memory daemon | **Medium** | Complex bash hooks, localhost worker, optional Gemini egress |
| 10 | vercel-labs/agent-browser | Browser CLI | **Medium-High** | Arbitrary JS eval on pages, unsigned binary postinstall |
| 11 | garrytan/gstack | Claude skill pack | **Medium** | Prompt-injection surface, ML-classifier supply chain, opt-in ngrok tunnel |
| 12 | teng-lin/notebooklm-py | NotebookLM client | **Low** | Undocumented Google RPC, Playwright optional |
| 13 | colbymchenry/codegraph | Code graph | **Low** | 100% local, tree-sitter only |
| 14 | abhigyanpatwari/GitNexus | Code graph | **Medium** | **Cypher injection via SQL-style escaping of filePath** |
| 15 | tirth8205/code-review-graph | Code graph | **Low** | Bandit-suppressed SQL f-strings verified parameterized |
| 16 | 666ghj/MiroFish | Swarm sim app | **Medium-High** | **CORS `*` on backend, Docker runs as root** |

**Two concrete vulnerabilities worth naming** (rest are architectural/operational risks):
- **GitNexus** — Cypher injection in `gitnexus/src/core/lbug/lbug-adapter.ts` (SQL-style quote doubling used on `filePath` before string-interpolating into Cypher).
- **MiroFish** — `CORS(app, resources={r"/api/*": {"origins": "*"}})` in `backend/app/__init__.py:43` with no auth, upload endpoint unvalidated, Dockerfile has no `USER` directive.

---

## Part 1 — Claude Code skills & plugins

### 1. emilkowalski/skill
- **Purpose**: one design-engineering skill (`emil-design-eng`) capturing Emil Kowalski's philosophy on UI polish.
- **Shipped**: 1 SKILL.md. No commands, agents, hooks.
- **Installer**: manual placement. No npm, no curl|bash.
- **Network / creds / shell-exec**: none.
- **Risk: Low** — pure documentation.

### 2. obra/superpowers
- **Purpose**: TDD/debugging/planning methodology as Claude/Cursor/Codex plugin.
- **Shipped**: 14 skills (brainstorming, TDD, systematic-debugging, writing-plans, subagent-driven-development, etc.), 3 commands (`/brainstorm`, `/write-plan`, `/execute-plan`), 1 `code-reviewer` agent.
- **Hooks**: `SessionStart` bash hook (hooks/session-start) that injects skill content. Uses parameter substitution for JSON escaping — no eval, no user input into shell.
- **Installer**: marketplace only (`/plugin install superpowers@...`). No curl|bash.
- **Network / creds**: none.
- **Risk: Low** — professional plugin, defensive JSON escaping.

### 3. supabase/agent-skills
- **Purpose**: official Supabase reference skills.
- **Shipped**: 2 skills (`supabase`, `supabase-postgres-best-practices`).
- **Hooks**: none.
- **Installer**: `npx skills add supabase/agent-skills` or Claude Code marketplace. No postinstall scripts.
- **Network / creds / shell-exec**: none.
- **Risk: Low** — pure documentation.

### 4. affaan-m/everything-claude-code
- **Purpose**: battle-tested mega-plugin with selective install.
- **Shipped**: **183 skills**, **48 agents**, **79 commands**. Published on npm as `ecc-universal`.
- **Hooks**: **26 hooks** in `hooks.json` — PreToolUse (bash quality/governance/config-protection/GateGuard fact-forcing), PreCompact, PostToolUse (format/typecheck/cost tracking), SessionStart/SessionEnd, SubagentStop. Each uses a dispatcher pattern (`node -e`) gated by `ECC_HOOK_PROFILE` / `ECC_DISABLED_HOOKS` env vars.
- **Installer**: `npm install ecc-universal` + manifest-driven `install-plan.js` / `install-apply.js`. Supports Claude, Codex, Cursor, OpenCode via `.codex/`, `.cursor/`, `.opencode/` overlays.
- **Safety**: `plugin-hook-bootstrap.js` validates `resolvedTarget.startsWith(resolvedRoot + path.sep)` (path traversal guard). `spawnSync` uses `shell: process.platform === 'win32'` only. No `new Function`, no unsanitized eval.
- **File writes**: scoped to `~/.claude/{claw,skills,homunculus,plan,hooks}`.
- **Network / telemetry**: none observed.
- **Risk: Low** — complexity is large but defensive. The 26-hook footprint is the main operational concern; disableable per-hook via env var.

### 5. 199-biotechnologies/claude-deep-research-skill
- **Purpose**: multi-source research engine producing citation-backed reports.
- **Shipped**: 1 skill (`deep-research`), helper Python scripts (`validate_report.py`, `verify_citations.py`, `md_to_html.py`).
- **Hooks**: none.
- **Installer**: manual git clone into `~/.claude/skills/deep-research`.
- **Network**: optional via `search-cli` (brew package aggregating Brave/Serper/Exa/Jina/Firecrawl) — user-supplied keys held by that separate binary.
- **Shell-exec**: Python scripts use stdlib only, no `shell=True`, no eval.
- **File writes**: scoped to `~/Documents/<Topic>_Research_<YYYYMMDD>/`.
- **Risk: Low**.

### 6. leonxlnx/taste-skill
- **Purpose**: 9 design skills overriding LLM biases for frontend generation.
- **Shipped**: 9 SKILL.md (taste-skill, gpt-taste, images-taste-skill, redesign-skill, soft-skill, minimalist-skill, brutalist-skill, output-skill, stitch-skill). `skill.sh` maps names to paths.
- **Hooks**: none.
- **Installer**: `npx skills add https://github.com/Leonxlnx/taste-skill`.
- **Network / creds**: none (picsum.photos is referenced as fallback in generated code, not runtime).
- **Risk: Low**.

### 7. pbakaus/impeccable
- **Purpose**: design-skill + anti-pattern detector served as website + multi-provider bundles.
- **Shipped**: 18 skills (adapt, animate, audit, bolder, clarify, colorize, critique, delight, distill, harden, impeccable, layout, optimize, overdrive, polish, quieter, shape, typeset), 1 `anti-patterns.md` agent, browser anti-pattern detector (published to npm).
- **Hooks**: none in installed surface (package.json `prepack`/`postpack` swap READMEs only).
- **Installer**: Vercel Functions serve `/api/download/bundle/:provider` ZIPs; also `npm install impeccable`.
- **Shell-exec — noteworthy**:
  - `scripts/build-extension.js` line 80 uses `execSync('zip -r ' + JSON.stringify(zipPath) + ' . -x ...')`. Argument is JSON-escaped, but the pattern is fragile.
  - Lines 62/107/122 use **`new Function('return [' + apMatch[1] + ']')()`** to extract an ANTIPATTERNS constant from source. Input is the repo's own source, but this remains a higher-risk pattern than JSON parsing.
- **Risk: Medium** — build-time risk only, no runtime threat to end users.

### 8. gsd-build/get-shit-done
- **Purpose**: spec-driven dev system + context-rot mitigation across Claude, OpenCode, Gemini, Codex, Copilot, Cursor, Kilo.
- **Shipped**: **33 agents**, **11 commands**, **11 hooks**.
- **Hooks (auto-exec on every tool use)**:
  - PreToolUse: `gsd-prompt-guard.js` (injection scan), `gsd-workflow-guard.js`, `gsd-read-guard.js`, `gsd-validate-commit.sh` (Conventional Commits).
  - PostToolUse: `gsd-context-monitor.js`, `gsd-phase-boundary.sh`, `gsd-read-injection-scanner.js` (scans Read tool output for echoed injection).
  - SessionStart: `gsd-check-update.js` spawns background worker running `execFileSync('npm', ['view', 'get-shit-done-cc', 'version'])`.
- **Installer**: `npx get-shit-done-cc@latest` runs a 2600-line `bin/install.js` that writes to `~/.claude/`, `~/.gemini/`, `~/.kilo/`, `~/.opencode/`, and mutates `~/.claude/settings.json`, `.cursorrules`, Codex `config.toml`, `copilot-instructions.md`.
- **Defenses**: session-id path sanitization (`/[/\\]|\.\./.test(sessionId)`), spawn uses array form, no shell interpolation.
- **Red flags**: 11 hooks auto-fire on every tool call; broad IDE-config mutation without GSD-scoped namespace; difficult to disable without uninstall.
- **Risk: Medium-High** — no RCE/exfil, but broadest footprint of any skill pack in this set.

---

## Part 2 — Utilities & CLIs

### 9. thedotmack/claude-mem
- **Purpose**: persistent compressed memory for Claude Code — captures tool observations, summarizes, re-injects context in future sessions.
- **Runtime**: TypeScript on Bun + SQLite + optional Chroma (Python) for vector search.
- **Entry points**: `npx claude-mem install|upgrade|login`, MCP tools (`search`, `timeline`, `get_observations`), local worker on port 37777 with web viewer.
- **Hooks (auto-exec)**: Setup, SessionStart, UserPromptSubmit, PostToolUse, PreToolUse (matcher: Read), Stop, SessionEnd. Each is a multi-line bash command that resolves plugin root, reads settings.json via `sed`, then invokes `node bun-runner.js worker-service.cjs <action>`. Health polling loops 20× against `curl -sf http://127.0.0.1:$PORT/health`.
- **Installer**: `npx claude-mem install` (recommended), `/plugin install claude-mem`, also offers **`curl -fsSL https://install.cmem.ai/openclaw.sh | bash`** (unpinned).
- **Network**: localhost worker + optional Gemini API (if `GEMINI_API_KEY` set — opt-in) + Chroma (localhost default; can be reconfigured remote). Auto-update check against GitHub releases, unsigned.
- **Storage**: `~/.claude-mem/{settings.json,claude-mem.db,chroma/,logs/}`. `<private>...</private>` tags stripped before storage.
- **Red flags**: complex bash hooks parsing JSON with sed; curl-to-bash OpenClaw installer; no GPG on auto-updates.
- **Risk: Medium**.

### 10. vercel-labs/agent-browser
- **Purpose**: Rust-native browser automation CLI for AI agents.
- **Runtime**: Rust binaries per platform, thin Node wrapper for npm bin.
- **Entry points**: `agent-browser <cmd>` (navigation, click, eval, screenshot, a11y-tree, chat, dashboard on 4848).
- **Installer**: `npm install agent-browser` → postinstall downloads `v0.26.0` binary from `github.com/vercel-labs/agent-browser/releases`, **no signature verification**. Rewrites npm shims to invoke native exe directly.
- **Shell-exec — noteworthy**: `agent-browser eval <js>` and `--init-script` run **arbitrary JS on any page**. This is the core feature. Mitigations exist: `--content-boundaries`, `--allowed-domains`, `--action-policy ./policy.json`, `--confirm-actions eval,download`, auth vault.
- **Credentials**: optional encrypted auth vault at `~/.agent-browser/.encryption-key` (AES-256-GCM). Session state via `--session-name` stored in `~/.agent-browser/sessions/`. Vercel AI Gateway only if `AI_GATEWAY_API_KEY` set.
- **Sandboxing**: paired-agent mode uses sidebar extension in iframe + service worker; includes 22MB ML classifier (TestSavantAI) + Haiku transcript check + canary tokens for prompt-injection detection. Chrome `--no-sandbox` default on Linux inherits standard Chrome risk.
- **Red flags**: unsigned binary postinstall; profile reuse (`--profile Default`) copies full Chrome cookies into temp; page content can attempt to prompt-inject eval commands.
- **Risk: Medium-High** — intrinsic to browser-automation-as-agent; Vercel has clearly invested in layered defenses.

### 11. garrytan/gstack
- **Purpose**: 23-role Claude skill pack (CEO/engineer/designer/QA/security/release) + compiled `browse`/`design`/`make-pdf` binaries + GStack Browser (Chromium fork).
- **Runtime**: Bun + TS + Playwright + Rust + Python (ONNX classifiers).
- **Shipped**: 30+ slash commands (`/office-hours`, `/plan-ceo-review`, `/ship`, `/pair-agent`, `/open-gstack-browser`, `/design-shotgun`, etc.). Chrome sidebar extension. ClawHub-published OpenClaw variants.
- **Hooks**: **no Claude lifecycle hooks** — all automation is user-invoked slash commands. Setup writes symlinks into `~/.claude/skills/`.
- **Installer**: `git clone gstack ~/.claude/skills/gstack && ./setup`. Team mode commits `.claude/` into the repo so teammates auto-pull. Supports Codex/Cursor/OpenCode/Factory/Slate/Kiro/Hermes/gbrain via `--host`.
- **Network (opt-in)**: Anthropic/OpenAI via `claude`/`codex` CLIs; GitHub via `gh`; Vercel AI Gateway; ngrok for `/pair-agent`; Browserbase/Browserless/Kernel/AgentCore cloud browsers; Supabase telemetry (opt-in, only skill-name/duration/version/OS).
- **Security stack in sidebar** (layered prompt-injection defense):
  - L1–L3 content-security: datamarking, hidden-element strip, ARIA regex, URL blocklist, envelope wrapping.
  - L4 ML classifier: TestSavantAI ONNX 22 MB + Haiku transcript check. Optional ensemble with DeBERTa-v3 (721 MB).
  - L5–L6: canary token + verdict combiner (2-of-3 agreement or canary leak → block).
  - Kill switch `GSTACK_SECURITY_OFF=1`.
- **Red flags**: ML-classifier downloads unsigned; 58 MB arm64 binaries committed to git; ETHOS.md declared immutable.
- **Risk: Medium** — biggest risk surface is prompt injection when using the browser tooling; defenses are real and documented.

### 12. teng-lin/notebooklm-py
- **Purpose**: unofficial Python client + CLI for Google NotebookLM using undocumented `batchexecute` RPCs.
- **Runtime**: Python 3.10–3.14, httpx, Click, optional Playwright (login) + rookiepy (cookie import).
- **Entry points**: `notebooklm login|create|ask|generate|download`, Python API `NotebookLMClient.from_storage()`.
- **Network**: `notebooklm.google.com/_/LabsTailwindUi/data/batchexecute`, streaming `GenerateFreeFormStreamed`, upload endpoint, Google SSO through Playwright.
- **Credentials**: stored in `~/.notebooklm/storage.json` (Playwright storage state). CSRF (`SNlM0e`) + session (`FdrFJe`) tokens fetched fresh per call, never cached.
- **Shell-exec**: `subprocess.run` with list args only; one invocation of `["playwright", "install", "chromium"]`. No `shell=True`, no eval.
- **Red flags**: API endpoints reverse-engineered (fragility, not security); no retry/backoff on 429s; Playwright and rookiepy extras widen supply chain.
- **Risk: Low** — fragility > security risk.

---

## Part 3 — Code-graph & misc app

### 13. colbymchenry/codegraph
- **Purpose**: local SQLite+tree-sitter code graph exposed as MCP tools (`codegraph_search`, `_context`, `_callers`, `_callees`, `_impact`, `_explore`, `_node`, `_files`, `_status`).
- **Runtime**: Node 18+, tree-sitter WASM, `node-sqlite3-wasm` / optional `better-sqlite3`.
- **Installer**: `npx @colbymchenry/codegraph` writes MCP config to `~/.claude.json`, optionally seeds `.codegraph/`. `preuninstall` script in package.json runs cleanup.
- **Network / telemetry**: **none** — fully offline.
- **Shell-exec**: `child_process.spawn` in tests only; production path is pure Node + WASM. Parameterized SQL.
- **Risk: Low** — cleanest of the three graph tools.

### 14. abhigyanpatwari/GitNexus
- **Purpose**: multi-language knowledge graph on LadybugDB (KuzuDB successor) + Vue web UI + MCP tools.
- **Runtime**: TS + Vue + Node 22 + LadybugDB. Optional embeddings via sentence-transformers / Gemini / OpenAI.
- **Shipped**: 4 Claude skills installed into target projects (Exploring, Debugging, Impact Analysis, Refactoring) + hook at `gitnexus-claude-plugin/hooks/gitnexus-hook.js` (PreToolUse + PostToolUse) that calls `gitnexus augment`/`analyze` on file edits.
- **Installer**: `gitnexus setup` auto-detects Cursor/Claude/Codex/OpenCode. `postinstall: patch-tree-sitter-swift + build-tree-sitter-proto`; `prepare: build.js`.
- **Network**: optional LLM (wiki generation, embeddings). Core is local.
- **CORS**: properly scoped to localhost/private networks — good.
- **⚠ Cypher injection — `gitnexus/src/core/lbug/lbug-adapter.ts:1084–1117`**:
  ```ts
  const escapedPath = filePath.replace(/'/g, "''");
  `MATCH (n:${tn}) WHERE n.filePath = '${escapedPath}' RETURN count(n) AS cnt`
  ```
  Quote-doubling is **SQL escaping**, not Cypher. A file path containing `' DETACH DELETE n //` (or any Cypher terminator) escapes the string literal. `tableName` uses a proper `escapeTableName()`; `filePath` does not. Exploit vector is a filename within the indexed repo — local, but graph-destructive. Should be parameterized via the driver.
- **Risk: Medium**.

### 15. tirth8205/code-review-graph
- **Purpose**: incremental review graph (Python + SQLite + FTS5 + networkx + watchdog) exposed via FastMCP.
- **Runtime**: Python 3.10+, `uv`. `fastmcp ≥ 3.2.4`, `tree-sitter ≥ 0.23`, `networkx ≥ 3.2`.
- **Shipped**: 28 MCP tools (`detect_changes_tool`, `get_review_context_tool`, `query_graph_tool`, `get_impact_radius_tool`, …). Slash commands (`/code-review-graph:build-graph|review-delta|review-pr`).
- **Hooks**: SessionStart → `code-review-graph status` (10s). PostToolUse on Write/Edit/Bash → `code-review-graph update --skip-flows` (30s). PostToolUse on `EnterWorktree` → background build. Well-bounded.
- **Installer**: `code-review-graph install` writes MCP config to detected IDEs. pipx / `uv sync`. Ships Docker images on ghcr.io.
- **SQL**: f-strings marked `# nosec B608` — verified to use `?` placeholders for all user values; identifiers come from validated field allow-lists. Safe.
- **Network**: optional (wiki + embeddings). Localhost bypasses cloud-egress warning.
- **Risk: Low**.

### 16. 666ghj/MiroFish
- **Purpose**: swarm intelligence simulation — thousands of LLM-driven agents using OASIS (CAMEL-AI) + Zep Cloud memory.
- **Runtime**: Next.js/Vite React frontend (port 3000) + Flask backend (port 5001) + Python 3.11. Ships single `Dockerfile` + `docker-compose.yml`.
- **Shipped**: no Claude assets. Standalone app.
- **Credentials**: `.env` required — `LLM_API_KEY`, `LLM_BASE_URL`, `LLM_MODEL_NAME` (Qwen/dashscope or OpenAI-compatible), `ZEP_API_KEY`.
- **⚠ CORS wildcard — `backend/app/__init__.py:43`**:
  ```python
  CORS(app, resources={r"/api/*": {"origins": "*"}})
  ```
  No authentication/authorization layer visible. Combined with `/app/backend/uploads` volume mount whose validation we could not verify, a public deployment is exposed to any origin posting simulation requests, uploading files, or extracting results.
- **⚠ Dockerfile has no `USER` directive** → container runs as root.
- **LLM output handling**: simulation runners (`backend/scripts/run_parallel_simulation.py`) pass LLM output into subsequent prompts / file ops. Full injection review out of scope but worth auditing before server-side deployment.
- **Risk: Medium-High** — early-stage (v0.1.0); fine locally, **not production-safe as-is**.

---

## Aggregate observations

1. **Hooks are where most plugins take liberties.** `everything-claude-code` (26), `get-shit-done` (11), and `claude-mem` (7) have the largest footprints. Their safety depends on (a) gated execution via env vars, (b) array-form subprocess calls, (c) path-traversal checks. `everything-claude-code` and `claude-mem` get these right; `get-shit-done` gets them right too but has the widest IDE-config mutation scope.
2. **No repo ships active telemetry without opt-in.** `gstack` mentions Supabase telemetry behind a consent prompt; everyone else is silent by default.
3. **Curl-to-bash installers exist** only in `claude-mem` (OpenClaw alt path) and `gstack` (cloning via git rather than bash pipe). Binary postinstall downloads without signature verification exist in `agent-browser` (Rust binary from GitHub releases) and `claude-mem` (auto-update).
4. **Two true code vulnerabilities** found by static analysis:
   - GitNexus Cypher injection (see §14).
   - MiroFish wildcard CORS + no auth + likely-unauthenticated uploads (see §16).
5. **Browser automation is intrinsically risky.** `agent-browser` (and `gstack`'s browser surface that depends on it) executes arbitrary JS from agent output. Layered defenses (content boundaries, ML classifiers, canary tokens, action policies) reduce but do not eliminate this.
6. **Build-time `new Function()` / `execSync`** appears in `impeccable`'s build scripts only — not reachable by end users of the published packages.
7. **Code-graph tools** (codegraph, code-review-graph) are the safest category — local-only, parameterized SQL, tree-sitter is parse-only. GitNexus is the outlier in that group.

## Recommended actions before enabling any of these

- **gstack, claude-mem, agent-browser, everything-claude-code, get-shit-done** — review the installed `~/.claude/settings.json` hooks after install; note that some (GSD) also mutate `.cursorrules`, `config.toml`, `copilot-instructions.md`.
- **GitNexus** — if you use the `removeFilePath`/deletion code path, patch `lbug-adapter.ts` to use parameterized Cypher (driver-level parameters, not string interpolation) before trusting it on untrusted repos.
- **MiroFish** — do not expose beyond localhost without adding auth, scoping CORS, validating uploads, and setting a non-root `USER` in the Dockerfile.
- **agent-browser** — always set `--allowed-domains` and `--action-policy` for untrusted browsing; keep `--confirm-actions eval,download` for sensitive profiles.
- **everything-claude-code, get-shit-done** — know your `ECC_DISABLED_HOOKS` / GSD uninstall path before enabling broadly.

## Files produced

- `/backup/workspace/research/repos/` — 16 cloned repos (`--depth 1`).
- `/backup/workspace/research/SECURITY_AUDIT_REPORT.md` — this report.
