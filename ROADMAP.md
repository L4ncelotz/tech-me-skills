# Tech-Me Roadmap

**Status as of Dec 2026** · **Latest Release:** `v1.1.1` (all 6 `v1.0.0` stable release gates passed + `v1.1.0` token efficiency & overhead benchmark + `v1.1.1` Snyk remediation)
This document outlines product direction and release criteria, not a binding schedule. For completed release details, see [CHANGELOG.md](CHANGELOG.md); for empirical benchmarks, see [evals/RESULTS.md](evals/RESULTS.md); for agent verification status, see [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md).

---

## 1. Guiding Principles

1. **Evidence before claims:** Do not mark agents as supported or promote benchmark claims without reproducible evaluation runs.
2. **Fix known gaps before adding features:** Close existing failure modes before expanding scope.
3. **Earn every layer of complexity:** New modes, wrappers, or instructions must be justified by real usage and measured benefit.
4. **Honesty with users:** Experimental labels, token/latency overhead, and limitations must match current empirical evidence.

---

## 2. Shipped (`v0.1.0` – `v1.1.0`)

- **Core skill & modes (`v0.1.0` – `v1.0.0`):** Structured architecture advisor (`default`, `quick`, `review`, `migrate`, `adr`, `help`), read-only repository inspection, lazy-loaded domain playbooks (`database`, `hosting`, `migration`), balanced 2–3 option comparisons, model default-stack bias guard, and untrusted-data boundaries.
- **Evaluation harness & fixtures:** 31 evaluation scenarios across 13 categories (including 7 negative-trigger scenarios, multilingual fixtures, multi-turn constraint-drift tests, and 4 repository fixtures), 6 unseen held-out scenarios (`evals/heldout_scenarios.json`), and a 3-way blinded runner (`baseline`, `short-prompt`, `tech-me`).
- **Verification & packaging:** Automated structural validator (`scripts/validate_repo.py`), `skills-ref` CI check, 50 unit tests, automated release ZIPs (`--skill-zip` + SHA-256 checksums), `7/7` mode smoke verification across **OpenCode `v2.3.2`**, **Antigravity**, and **OpenAI Codex CLI `0.159.2`**, full **21/21** core evals (`n = 3`) on Antigravity and OpenCode, and a 5-case human blind spot-check.
- **Token efficiency & measured overhead (`v1.1.0`):** Compressed `skills/tech-me/SKILL.md` by **28.5%** (`~3,531` → `~2,525` est. tokens) with zero critical failures across 10 blinded scenarios (`n = 3`: 6 held-out unseen + 4 critical-failure regression) and published measured Token & Latency Overhead comparisons in [evals/RESULTS.md](evals/RESULTS.md).

See [CHANGELOG.md](CHANGELOG.md) for the full version history.

---

## 3. Maintenance & Future Backlog (Community / Signal-Driven)

`tech-me-skills` is feature-complete at `v1.1.0`. Further changes are gated on real user feedback or community verification:

- [ ] **Verify Claude Code & `claude.ai` install paths:** Run `claude plugin validate .`, verify `/plugin marketplace add L4ncelotz/tech-me-skills` and `tech-me-skill-<ver>.zip` upload on `claude.ai` ([Issue #21](https://github.com/L4ncelotz/tech-me-skills/issues/21)). Remove Experimental labels in `README.md` once confirmed.
- [ ] **Trim marketplace bundle (`source: "./"`):** Update `.claude-plugin/marketplace.json` once Claude Code plugin layout is verified so plugin installs exclude `evals/runs/` and `tests/`.
- [ ] **Frontier-model spot-check:** Measure incremental lift and critical-failure reduction on frontier reasoning models (e.g., Claude Sonnet/Opus, Gemini Pro, GPT-5) alongside smaller/fast models.
- [ ] **Independent external human blind review:** Expand the 5-case maintainer-blinded spot-check with non-maintainer senior/staff engineers.

---

## 4. `v1.0.0` Stable Release Gates (Passed 6/6)

- [x] Verified compatibility across at least **3 agents** ([docs/COMPATIBILITY.md](docs/COMPATIBILITY.md)) — *OpenCode `v2.3.2`, Antigravity, and OpenAI Codex CLI `0.159.2`*.
- [x] Full evaluation suite (`n >= 3`) executed on at least **2 agents** with zero unresolved critical failures *(Antigravity 21/21 complete; OpenCode 21/21 complete with 0 unresolved critical failures)*.
- [x] Verified low false-positive trigger rate on routine coding tasks *(`0/18` false positives across 6 routine tasks on Antigravity + `0/3` on unseen held-out regex fix + negative-trigger smoke tests on OpenCode and Codex)*.
- [x] Human blind spot-check completed on high-risk scenarios alongside LLM judge results *(`3W / 2T / 0L`, 0 critical failures; maintainer-blinded caveat documented in `evals/RESULTS.md`)*.
- [x] Real-world user feedback incorporated into the core skill and regression suite *(multi-turn constraint-drift regression, coupled service-extraction fixture, and balanced 2–3 option comparison)*.
- [x] All installation and usage docs match verified behavior across every listed channel *(`npx skills add` verified across 3 agents; Claude Code plugin & `claude.ai` ZIP explicitly marked Experimental / unverified in `README.md` and `docs/COMPATIBILITY.md`)*.

---

## 5. Known Technical Risks

- **Overclaiming evidence:** Every benchmark figure must state `n`, model name, agent harness, and evaluation date.
- **Evaluated model tier:** Current evaluations ran on smaller/fast models (`flash`, `deepseek-v4.1-flash-free`, `gpt-5.6-luna`); incremental gain over frontier reasoning models is currently unmeasured.
- **Prompt-layer soft guardrails:** Read-only and secret-file rules in `SKILL.md` are advisory instructions, not OS or sandbox security boundaries; always pair with host agent permissions.
- **Single-turn discovery vs. rubric:** Single-turn fixtures can penalize Turn-1 clarifying questions where a baseline answers immediately; prefer multi-turn `user_simulator` fixtures for discovery-heavy cases.
- **Marketplace `source: "./"` bundle size:** Should be narrowed once Claude Code plugin verification ([Issue #21](https://github.com/L4ncelotz/tech-me-skills/issues/21)) confirms safe sub-directory packaging.
- **Unjustified complexity:** If a short prompt matches the skill on a task, simplify the skill rather than adding more rules.
- **Single-agent lock-in:** Keep `SKILL.md` strictly portable; isolate agent-specific wrappers in `.claude-plugin/` or `commands/`.

---

## 6. Explicit Non-Goals (Out of Scope)

- Modifying user code, installing packages, or deploying infrastructure (Tech-Me is strictly advisory and read-only).
- Guaranteeing an objectively "optimal" stack.
- Citing live cloud pricing, quotas, or current version numbers without primary-source verification.
- Building an MCP server, web dashboard, custom analytics service, or multi-skill ecosystem inside this repository.
