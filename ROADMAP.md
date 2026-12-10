# Tech-Me Roadmap

**Status as of Dec 2026** · **Latest Release:** `v1.0.0` (all 6 stable release gates passed)
This document outlines product direction and release criteria, not a binding schedule. For completed release details, see [CHANGELOG.md](CHANGELOG.md); for empirical benchmarks, see [evals/RESULTS.md](evals/RESULTS.md); for agent verification status, see [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md).

---

## 1. Guiding Principles

1. **Evidence before claims:** Do not mark agents as supported or promote benchmark claims without reproducible evaluation runs.
2. **Fix known gaps before adding features:** Close existing failure modes before expanding scope.
3. **Earn every layer of complexity:** New modes, wrappers, or instructions must be justified by real usage and measured benefit.
4. **Honesty with users:** Pre-release labels and limitations must match current empirical evidence.

---

## 2. Shipped (`v0.1.0` – `v0.4.1`)

- **Core skill & modes:** Structured architecture advisor (`default`, `quick`, `review`, `migrate`, `adr`, `help`), read-only repository inspection, lazy-loaded domain playbooks (`database`, `hosting`, `migration`), and untrusted-data boundaries.
- **Evaluation harness & fixtures:** 31 evaluation scenarios across 13 categories (including 7 negative-trigger scenarios, multilingual fixtures, multi-turn constraint-drift tests, and 4 repository fixtures), 6 unseen held-out scenarios (`evals/heldout_scenarios.json`), and a 3-way blinded runner (`baseline`, `short-prompt`, `tech-me`).
- **Verification & packaging:** Automated structural validator (`scripts/validate_repo.py`), `skills-ref` CI check, unit tests, automated release ZIPs (`--skill-zip` + SHA-256 checksums), and `7/7` mode smoke verification across **OpenCode `v2.3.2`**, **Antigravity**, and **OpenAI Codex CLI `0.159.2`**.

See [CHANGELOG.md](CHANGELOG.md) for the full version history.

---

## 3. Upcoming Milestones

### `v0.5.0` — Packaging, Held-Out Evidence & Token Efficiency
- [ ] **Verify Claude Code & `claude.ai` install paths:** Run `claude plugin validate .`, verify `/plugin marketplace add L4ncelotz/tech-me-skills` and `tech-me-skill-<ver>.zip` upload on `claude.ai` ([Issue #21](https://github.com/L4ncelotz/tech-me-skills/issues/21)). Remove Experimental labels in `README.md` once confirmed.
- [ ] **Trim marketplace bundle (`source: "./"`):** Update `.claude-plugin/marketplace.json` once plugin layout is verified so installs do not bundle `evals/runs/` and `tests/`.
- [x] **Held-out blind evaluation (`n >= 3`):** Executed `evals/heldout_scenarios.json` (6 unseen scenarios, `n = 3`, 3-way blinded on `flash`) — **Tech-Me 97.2%** vs Baseline 88.0% vs Short-Prompt 84.0% (`evals/runs/run_20261207_v041_heldout_3way.json`).
- [ ] **Token footprint optimization (`v1.1.0`):** Reduce `skills/tech-me/SKILL.md` prompt size by removing cross-file duplication after `v1.0.0`, while verifying zero regression on held-out and critical-failure scenarios.

### `v0.6.0` — Cross-Agent Eval Depth & Independent Review
- [x] **Complete 2nd-agent full eval (`n >= 3`):** Completed **21/21** core scenarios (`n = 3`) on OpenCode `v2.3.2` (`opencode/deepseek-v4.1-flash-free`) with **0 unresolved critical failures** (`run_20261207_v041_opencode_batch1_3way.json`, `run_20261210_v100_opencode_batch2_3_3way.json`, `run_20261207_v041_opencode_permdoc.json`).
- [x] **Human blind spot-check:** Completed 5-case blind `A/B` spot-check on high-risk scenarios (`evals/runs/run_20261207_human_blind_spotcheck.json`: Tech-Me **3W / 2T / 0L**, 0 critical failures; maintainer-blinded caveat documented in `evals/RESULTS.md`).

---

## 4. `v1.0.0` Stable Release Gates

All **6/6** gates passed for `v1.0.0`:

- [x] Verified compatibility across at least **3 agents** ([docs/COMPATIBILITY.md](docs/COMPATIBILITY.md)) — *OpenCode `v2.3.2`, Antigravity, and OpenAI Codex CLI `0.159.2`*.
- [x] Full evaluation suite (`n >= 3`) executed on at least **2 agents** with zero unresolved critical failures *(Antigravity 21/21 complete; OpenCode 21/21 complete with 0 unresolved critical failures)*.
- [x] Verified low false-positive trigger rate on routine coding tasks *(`0/18` false positives across 6 routine tasks on Antigravity + `0/3` on unseen held-out regex fix + negative-trigger smoke tests on OpenCode and Codex)*.
- [x] Human blind spot-check completed on high-risk scenarios alongside LLM judge results *(`3W / 2T / 0L`, 0 critical failures; maintainer-blinded caveat documented in `evals/RESULTS.md`)*.
- [x] Real-world user feedback incorporated into the core skill and regression suite *(multi-turn constraint-drift regression, coupled service-extraction fixture, and balanced 2–3 option comparison)*.
- [x] All installation and usage docs match verified behavior across every listed channel *(`npx skills add` verified across 3 agents; Claude Code plugin & `claude.ai` ZIP explicitly marked Experimental / unverified in `README.md` and `docs/COMPATIBILITY.md`)*.

---

## 5. Known Technical Risks

- **Overclaiming evidence:** Every benchmark figure must state `n`, model name, agent harness, and evaluation date.
- **Test-set overfitting & same-family judging:** Re-testing fixes on tuning scenarios proves regression removal, not generalization. Unbiased held-out evaluation and independent human/cross-family spot-checks remain required before `v1.0.0`.
- **Evaluated model tier:** Current evaluations ran on smaller/fast models (`flash`, `deepseek-v4.1-flash-free`, `gpt-5.6-luna`); incremental gain over frontier reasoning models is currently unmeasured.
- **Single-turn discovery vs. rubric:** Single-turn fixtures can penalize Turn-1 clarifying questions where a baseline answers immediately; prefer multi-turn `user_simulator` fixtures for discovery-heavy cases.
- **Marketplace `source: "./"` bundle size:** Must be resolved before `v1.0.0` so plugin installs exclude test and eval artifacts.
- **Unjustified complexity:** If a short prompt matches the skill on a task, simplify the skill rather than adding more rules.
- **Single-agent lock-in:** Keep `SKILL.md` strictly portable; isolate agent-specific wrappers in `.claude-plugin/` or `commands/`.

---

## 6. Explicit Non-Goals (Out of Scope)

- Modifying user code, installing packages, or deploying infrastructure (Tech-Me is strictly advisory and read-only).
- Guaranteeing an objectively "optimal" stack.
- Citing live cloud pricing, quotas, or current version numbers without primary-source verification.
- Building an MCP server, web dashboard, custom analytics service, or multi-skill ecosystem before `v1.0.0`.
