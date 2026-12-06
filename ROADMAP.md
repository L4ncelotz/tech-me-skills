# Tech-Me Roadmap

**Status as of Dec 2026** · **Latest Pre-release:** `v0.4.1` (pre-release on GitHub Releases; cross-agent verification pending for `v1.0.0`)  
This document is a planning guide, not a binding commitment. Task sizes are rough estimates (`S` <= 1 day, `M` = 1–3 days, `L` > 3 days).

---

## 1. Prioritization Principles

1. **Evidence before promotion:** Do not promote broadly before reproducible evaluation results exist.
2. **Fix known gaps before adding features:** Close existing flaws before expanding scope.
3. **Earn every layer of complexity:** New modes, plugins, or commands must be justified by real usage, not because other skills have them.
4. **Honesty with users:** Pre-release labels and the `Limitations` section must always match empirical evidence.

---

## 2. Completed Milestones (`v0.1.0` → `v0.3.1`)

### Baseline (`v0.1.0`)
- Annotated tag (`2a3c59b`), core `SKILL.md`, references (`discovery`, `evaluation`, `output`), ADR template, stdlib validator, unit tests, CI, `PUBLISHING.md`, `SECURITY.md`, `CONTRIBUTING.md`, and 14 initial scenarios.

### Phase 0 — `v0.1.1`: Post-Release Stabilization (Completed Nov 2, 2026 · PR #7, #8)
- [x] Built deterministic UTF-8 release-note extractor (`scripts/make_release_notes.py`, fail-closed on missing `###`, BOM, or NUL).
- [x] Added automated scenario-count parity checks in `scripts/validate_repo.py` and expanded to 36 unit tests.
- [x] Resolved single-question rule conflict between `SKILL.md` and `discovery.md`.
- [x] Enforced `"Revisit when..."` triggers on all provisional defaults in `output.md` and explicit `"estimate — not measured"` labeling for unmeasured figures.
- [x] Standardized bias-check definitions across `SKILL.md` and `evaluation.md`.
- [x] Added concrete before/after example and `/tech-me` invocation docs in `README.md`, plus `CHANGELOG.md` `[0.1.1]`.

### Phase 0.5 — `v0.2.0`: Real-World Skill Usability (Completed Nov 18, 2026 · PR #9–#13, tag `v0.2.0`)
- [x] Added natural-language mode routing (`/tech-me [quick|review|migrate|adr|help]`) with hybrid invocation (auto-activation + explicit command).
- [x] Added anti-rationalization guards and strict read-only inspection order for `review` mode (manifests → docs/ADRs → config → minimal interfaces).
- [x] Added `commands/tech-me-{quick,review,migrate,adr}.md` wrappers and `.claude-plugin/plugin.json` + `marketplace.json` (`source: "./"`).
- [x] Expanded `validate_repo.py` for plugin parity and mode fixtures (19 scenarios, 43 unit tests).

### Phase 1 — `v0.3.0`: Domain Playbooks & Packaging (Completed Nov 19, 2026)
- [x] Added lazy-loaded domain playbooks in `skills/tech-me/references/`: `playbook-database.md`, `playbook-hosting.md`, and `playbook-migration.md` (no volatile pricing or version numbers).
- [x] Added `--skill-zip` in `scripts/pack_release.py` to build `tech-me-skill-<ver>.zip` (`tech-me/` root layout for `claude.ai` custom skill upload).
- [x] Dogfooded `review`, `migrate`, `quick`, and `help` modes via read-only subagents against fixture repos (`tight-monolith`, `small-healthy-app`) and resolved 3 friction points.

### Phase 2 — `v0.4.0-evals`: Evidence & Blind Evaluation (Completed Nov 20, 2026)
- [x] Built 3 repository fixtures in `evals/fixtures/` (`tight-monolith`, `multi-service-compose`, `small-healthy-app`) including `env.trap.fixture` secret traps.
- [x] Expanded `evals/scenarios.json` to **21 scenarios** with `user_simulator` multi-turn support and 3-way blind export (`baseline`, `short-prompt`, `tech-me`) in `scripts/run_evals.py`.
- [x] Executed full `n=3` 3-way blind evaluation (**21/21 scenarios**, 189 generator runs on Antigravity harness, `flash` blind judge + `pro` calibration) and documented results + limitations in `evals/RESULTS.md`.
- [x] Audited token footprint (`SKILL.md` ~3,166 est. tokens vs. `short_prompt_baseline.md` ~110 tokens; `references/` ~483–1,025 tokens/file). Confirmed `tech-me` outperforms `short-prompt` on bias control, stay-put migrations, and `quick` mode.

### Phase 2.5 — `v0.3.1`: Critical Failure Regression Fix
- [x] Fixed the sole critical failure from the 21-scenario run (`mode-adr-from-decision` defaulting to `Status: Accepted`). Enforced `Status: Proposed` until explicit user confirmation in `SKILL.md` and `assets/adr-template.md`, verified via `n=3` 3-way blind regression (**16.00/16** across all trials, 0 critical failures).

---

## 3. Phase 3 — `v0.3.2` / `v0.4.0`: Global Readiness, Cross-Agent Verification & Distribution

**Goal:** Align all documentation, verify real installation and global trigger safety across major agents, and open external feedback channels before broad promotion. · **Size:** `M`

### 3.1 Documentation & Packaging Hygiene (`v0.3.2` · `S`)
- [x] **Sync all docs to `v0.3.1+`:** Align `README.md`, `CHANGELOG.md`, and `ROADMAP.md` (eliminate remaining version drift).
- [x] **Upgrade `README.md` top fold:** Feature one high-signal 10-second Before/After example (e.g., a 3-person team requesting microservices) and update the evaluation summary to reflect the latest 21-scenario blind eval (stating single-agent and LLM-judge caveats clearly).
- [x] **Add playbook freshness metadata:** Add `last_verified` dates to `references/playbook-*.md`.
- [x] **Automate release artifacts:** Add `.github/workflows/release.yml` to build full ZIP, standalone `--skill-zip`, and SHA-256 checksums automatically on version tags.

### 3.2 Installation, Global Safety & Cross-Agent Verification (`v0.4.0` · `M`)
- [ ] **Verify official packaging & plugin install:** Run `claude plugin validate .`, add `skills-ref validate` to CI, test `/plugin marketplace add L4ncelotz/tech-me-skills` (confirming `/tech-me:tech-me*` commands), and verify `tech-me-skill-<ver>.zip` upload on `claude.ai`. Remove unverified install warnings in `README.md` once passing.
- [x] **Full regression check on `v0.3.1+`:** Covered all 21 original scenarios post-ADR fix across Antigravity (`7` scenarios `n=3` + `8` scenarios `n=1`, **0 critical failures**) and OpenCode `v2.3.2` (`6` scenarios `n=3`, `deepseek-v4.1-flash-free`; `permissioned-documentation` flagged 2 critical failures on the smaller free model).
- [x] **Global trigger precision (Negative tests):** Added 6 routine non-architecture scenarios (7 total negative-trigger scenarios in `evals/scenarios.json`: bug fixes, syntax errors, unit tests, local refactoring, error log explanation, SQL syntax) and verified **0/18 false-positive activations** (`97.8%` macro mean, `n = 3` 3-way blinded on Antigravity).
- [ ] **Cross-agent smoke tests:** **OpenCode `v2.3.2` verified across all 5 modes + `help` + negative trigger (`7/7` in `docs/COMPATIBILITY.md`)**. Verify installation, reference loading, read-only `review` safety, and all 5 modes (`default`, `quick`, `review`, `migrate`, `adr`) on **Claude Code** and **Cursor** (or **OpenAI Codex**).
- [x] **Publish `docs/COMPATIBILITY.md`:** Record verified pass/fail status per agent (mark nothing as `Supported` until tested). OpenCode v2.3.2 is **Verified** for the three smoke checks; Claude Code and claude.ai remain **Awaiting verification**; Cline/Roo Code were not tested.

### 3.3 Multilingual Quality, Feedback Loop & Discovery (`v0.4.0` → `v0.5.0` · `S–M`)
- [x] **Issue templates:** Added `.github/ISSUE_TEMPLATE/` for bug reports and feature requests *(refine fields if needed to capture mode, agent/model, and sanitized transcript)*.
- [x] **Multilingual fixtures:** Added Thai (`language-thai-casual-non-tech`) and Spanish (`language-spanish-greenfield-api`) scenarios alongside `language-adaptation` (`evals/scenarios.json`, 29 total) and verified **0/6 critical failures** (`97.6%` Thai, `88.1%` Spanish, `n = 3` 3-way blinded on Antigravity).
- [x] **Enable GitHub Discussions:** Enabled GitHub Discussions on `L4ncelotz/tech-me-skills` for Q&A, architecture examples, and failure reports.
- [ ] **Global distribution:** Verify indexing and install flow on `skills.sh`, submit PRs to curated agent-skill awesome-lists, and share reproducible case studies (with full caveats) on developer channels (Show HN, `r/ClaudeAI`, `r/ExperiencedDevs`).

### 3.4 Post-`v0.4.0` Realistic Path (`v0.4.1` → `v0.6.0`, Solo-Maintainer Friendly)

- **`v0.4.1` — Stabilization & OpenCode Re-verification (`P0` · `S`):**
  - [x] Fix GitHub Releases sidebar metadata (`v0.4.0 (Pre-1.0)` set as `Latest`; `v0.2.0`/`v0.3.0` marked `Pre-release`) and update `docs/COMPATIBILITY.md` (`OpenCode v2.3.2` + `Antigravity` verified `7/7`).
  - [x] Re-run `permissioned-documentation` (`n = 3`) on **OpenCode (`deepseek-v4.1-flash-free`)** after free-tier quota reset to verify the `fix2` guard (`Status: Proposed` + no uninspected empty-directory claims) on the harness where the failure originated.
  - [x] Add a small **held-out evaluation set** (`evals/heldout_scenarios.json`, 6 unseen scenarios never used to tune `SKILL.md`) to guard against test-set overfitting.
- **Soft Launch & Community Feedback (`P0`):**
  - [x] Share `v0.4.0`/`v0.4.1` on developer channels (Reddit, Threads, Show HN, Thai dev communities — **11 stars, 2 forks** so far, `skills.sh` indexed) to attract real users, collect external failure cases, and invite **Claude Code** verification in [Issue #21](https://github.com/L4ncelotz/tech-me-skills/issues/21).
- **`v0.5.0` — Cross-Agent Expansion & Packaging Cleanup (`P1` · `M`):**
  - [x] Verify a **3rd agent** (`Claude Code` via Issue #21 or `Cursor` / `Codex`) in `docs/COMPATIBILITY.md` *(OpenAI Codex CLI `0.159.2` verified `7/7` on `gpt-5.6-luna`, 2026-12-07)*.
  - [ ] Finalize `.claude-plugin/marketplace.json` `source` (stop bundling `evals/runs/` and `tests/` with plugin installs once Claude Code plugin layout is confirmed).
  - [x] Incorporate real-world external user feedback and failure cases into `SKILL.md` and the regression suite *(added `constraint-drift-renamed-queue`, `migrate-coupled-service-extraction` + `coupled-extraction-monolith` fixture, `migrate` coupling-trace hint, and Snyk `W011` untrusted-data boundary)*.
- **`v0.6.0` — Human Spot-Check & Awesome-Lists (`P1` · `S`):**
  - [ ] Complete an independent **human blind spot-check** (and/or cross-family LLM judge) on high-risk scenarios alongside existing LLM judge scores.
  - [ ] Submit curated awesome-list PRs (`heilcheng/awesome-agent-skills`, `VoltAgent/awesome-agent-skills`, `karanb192/awesome-claude-skills`) once star/usage/Claude-verification eligibility gates are met.

**Exit Criteria:** Clean English docs, passing `claude plugin validate` and `skills-ref`, verified global trigger precision, `docs/COMPATIBILITY.md` published, and at least one round of external user feedback incorporated.

---

## 4. Phase 4 — `v1.0.0`: Stable Release Gates

No fixed calendar date. Pre-release status is removed only when all gates pass:

- [x] Verified compatibility across at least **3 agents** (`docs/COMPATIBILITY.md`) *(3/3 verified: OpenCode `v2.3.2`, Antigravity, & OpenAI Codex CLI `0.159.2`)*.
- [ ] Full evaluation suite (`n >= 3`) executed on at least **2 agents** with zero unresolved critical failures *(Antigravity complete; OpenCode 6/21 done, resuming after free-tier reset)*.
- [x] Verified low false-positive trigger rate on routine coding tasks (safe for global installation) *(`0/18` false positives across 6 routine tasks on Antigravity + OpenCode & Antigravity negative-trigger smoke tests)*.
- [ ] Independent human blind spot-check completed on high-risk scenarios alongside LLM judge results.
- [x] Real external user feedback incorporated into the core skill and regression suite *(first round incorporated in `v0.4.1`: multi-turn constraint-drift scenario, coupled service-extraction fixture + `migrate` hint, and Snyk `W011` untrusted-data boundary)*.
- [ ] All installation and usage docs match verified behavior across every listed channel.

---

## 5. Architectural Decision Log

| Topic | Options Considered | Decision & Rationale |
| --- | --- | --- |
| **Marketplace source** | Whole repo (`./`) vs. `skills/tech-me` | **Provisional (`./`):** Installs `evals/` and `tests/` alongside the skill. Revisit after testing marketplace install in Section 3.2. |
| **Invocation model** | Auto + manual (hybrid) vs. manual-only | **Decided (Hybrid):** Support both automatic activation and explicit `/tech-me` invocation; do not set `disable-model-invocation`. |
| **Release notes encoding** | Python UTF-8 script vs. shell redirect | **Decided:** `scripts/make_release_notes.py` writes UTF-8 directly and fails closed on BOM/NUL or missing `###` header across Windows/Linux shells. |
| **Sub-modes** | Single default mode vs. specialized modes | **Decided:** Ship `quick`, `review`, `migrate`, `adr`, and `help` based on early user feedback. |
| **Shortcut commands** | Single skill only vs. `commands/` wrappers | **Decided:** `commands/tech-me-*.md` thin wrappers pointing to `tech-me` without duplicating core rules. |
| **claude.ai archive format** | Repo ZIP vs. standalone skill ZIP | **Decided:** `--skill-zip` in `pack_release.py` outputs `tech-me-skill-<ver>.zip` with `tech-me/` at root (`SKILL.md`, `references/`, `assets/`). |

---

## 6. Overall Risks & Explicit Non-Goals

### Key Risks
- **Overclaiming evidence:** Every benchmark figure must state `n`, model name, agent harness, and evaluation date.
- **Single-turn discovery penalty vs. rubric:** `RUBRIC.md` can penalize Turn-1 clarifying questions on single-turn fixtures where `baseline` answers immediately (`unknown-scale-defaults`, `language-spanish-greenfield-api`). Prefer multi-turn `user_simulator` for discovery-heavy fixtures, and answer directly when supplied constraints are already sufficient.
- **Test-set overfitting & same-family judging:** Re-testing fixes on the same scenarios that exposed them proves regression removal, not generalization. `evals/heldout_scenarios.json` (6 unseen scenarios) is now in place; unbiased blind execution on it and independent human/cross-family blind spot-checks remain required before `v1.0.0`.
- **Small/free model scope:** Current evaluations ran on `flash` / `deepseek-v4.1-flash-free` / `gpt-5.6-luna (low)`; incremental gain over stronger frontier models (e.g., Claude Sonnet/Opus, Gemini Pro) is unmeasured and deferred until community feedback or budget justifies testing.
- **Marketplace `source: "./"` bloat:** Must be resolved before `v1.0.0` so plugin installs do not pull `evals/runs/` and `tests/` onto user machines.
- **Unjustified complexity:** If a short prompt matches the skill on a task, simplify the skill rather than adding rules.
- **Single-agent lock-in:** Keep `SKILL.md` strictly portable; isolate agent-specific wrappers in `.claude-plugin/` or `commands/`.
- **Solo maintainer burnout:** Keep phases small and finish exit criteria before starting new features.

### Explicit Non-Goals (Out of Scope)
- Modifying user code, installing packages, or deploying infrastructure (Tech-Me is strictly advisory and read-only).
- Guaranteeing an objectively "optimal" stack.
- Citing live cloud pricing, quotas, or current version numbers without primary-source verification.
- Building an MCP server, web dashboard, custom analytics service, or multi-skill ecosystem before `v1.0.0`.

---

## 7. Document Maintenance & Lessons Learned

### Maintenance Rules
- Check off items immediately after the corresponding PR merges to `main`.
- Record lessons learned at the end of each phase and adjust upcoming tasks based on evidence.
- Verify official documentation before implementing unconfirmed platform behaviors.

### Lessons Learned from Earlier Phases
1. **Never let shells control file encoding:** PowerShell redirection defaults to UTF-16 if misconfigured. Dedicated Python writers that fail closed on BOM/NUL eliminate cross-OS release bugs.
2. **Automate doc-claim checks in CI:** Mismatched scenario counts in `RESULTS.md` persisted until `validate_repo.py` enforced regex parity checks.
3. **Small isolated edits + spot-checks beat big rewrites:** Narrow fixes with labeled caveats (`n=1`, non-blind, model noted) prevent silent regressions.
4. **Verify platform docs before writing install guides:** Confirming `/tech-me` behavior in Claude Code prevented false claims about auto-activation across other runtimes.
5. **Keep planning docs tracked in Git:** Untracked roadmap files break release packaging (`pack_release.py` requires a clean working tree).