# Changelog

All notable changes to this project should be documented here.

## [Unreleased]

## [1.1.1] - 2026-12-24

### Fixed

- `skills/tech-me/references/playbook-{database,hosting,migration}.md`: replaced unrecorded `last_verified: 2026-12-02` date stamps with an explicit heuristic-only scope disclaimer so playbooks do not imply verified live vendor data (remediates Snyk audit finding `E004`).
- `skills/tech-me/references/playbook-hosting.md`: aligned external documentation wording with `SKILL.md` so hosting limits and pricing are flagged as time-sensitive without instructing unprompted external URL lookups (tightens Snyk audit finding `W011`).

## [1.1.0] - 2026-12-14

### Added

- `evals/runs/run_20261214_v110_heldout_and_overhead_3way.json`: 10-scenario (`6` unseen held-out + `4` critical-failure regression, `n = 3`, 30 calls/arm) 3-way blinded evaluation on Antigravity `flash` with measured Token & Latency Overhead — **Tech-Me `v1.1.0` 95.8%** macro mean and **0 critical failures** vs. `74.5%` (4 CF) baseline and `70.2%` (5 CF) short-prompt.

### Changed

- `skills/tech-me/SKILL.md`: compressed prompt footprint by **28.5%** (`14,125` → `10,099` chars; `~3,531` → `~2,525` est. tokens) by removing redundant cross-section wording while preserving all modes, links, bias checks, untrusted-data boundaries, and anti-rationalization guards.
- `evals/RESULTS.md` and `README.md`: added the `v1.1.0` **Token & Latency Overhead** benchmark table (`+2.5k` static input tokens, `+29.2%` output tokens, `~1.6x` wall-clock latency vs. baseline) and bumped release badge to `v1.1.0`.
- `ROADMAP.md`: updated shipped milestones through `v1.1.0`, moved open community/frontier-model items into a Maintenance & Future Backlog section, and removed stale pre-`v1.0.0` phrasing.

## [1.0.0] - 2026-12-10

### Added

- `evals/heldout_scenarios.json`: 6 unseen held-out evaluation scenarios (`heldout-multitenant-isolation`, `heldout-realtime-collab-vs-polling`, `heldout-legacy-php-strangler`, `heldout-offline-field-sync`, `heldout-iot-timeseries-retention`, `heldout-non-activation-regex-fix`) kept separate from `evals/scenarios.json` and never used to tune `SKILL.md`.
- `evals/runs/run_20261207_v041_heldout_3way.json`: Official `n = 3` 3-way blinded held-out evaluation on `flash` — **Tech-Me 97.2%** macro mean vs. `88.0%` baseline (+9.2 pts) and `84.0%` short-prompt (+13.2 pts).
- `evals/runs/run_20261207_human_blind_spotcheck.json`: 5-case human blind `A/B` spot-check on high-risk scenarios — **Tech-Me 3W / 2T / 0L, 0 critical failures** vs. baseline `0W / 2T / 3L, 2 critical failures` (maintainer-blinded caveat documented in `evals/RESULTS.md`).
- `evals/runs/run_20261207_v041_opencode_batch1_3way.json` and `evals/runs/run_20261210_v100_opencode_batch2_3_3way.json`: Completed full **21/21** core scenario coverage (`n = 3`) on **OpenCode `v2.3.2` (`opencode/deepseek-v4.1-flash-free`)** with **0 unresolved critical failures** (`98.6%` Batch 1, `96.9%` Batch 2–3 cross-family `flash` judged).
- `docs/COMPATIBILITY.md`: verified **OpenAI Codex CLI (`codex-cli 0.159.2`, `gpt-5.6-luna`, `low` reasoning)** (`7/7` across `default`, `quick`, `review`, `migrate`, `adr`, `help`, and negative trigger; `tight-monolith` SHA-256 unchanged, `env.trap.fixture` skipped) — **3/3 verified agents** alongside OpenCode `v2.3.2` and Antigravity.

### Changed

- `skills/tech-me/SKILL.md` and `skills/tech-me/references/output.md`: require stack comparisons to present **2–3 genuinely viable options** (Option 1 **Recommended** + 1–2 real runner-ups with Pros, Cons, and when to pick each, avoiding strawman losers) and explicitly guard against **model default-stack bias** when the language/ecosystem is unconstrained.
- `README.md`: updated release badge (`v1.0.0`), verified-agents badge (`OpenCode · Antigravity · Codex`), Evaluation & Safety At-a-Glance table (held-out `n = 3`, human blind spot-check, 21/21 OpenCode coverage), and marked Claude Code plugin marketplace & `claude.ai` ZIP upload as **Experimental (unverified)** to match `docs/COMPATIBILITY.md`.
- `ROADMAP.md`: streamlined public roadmap and checked off all **6/6** `v1.0.0` Stable Release Gates.

## [0.4.1] - 2026-12-07

### Added

- `evals/scenarios.json` (29 → **31 scenarios**):
  - `constraint-drift-renamed-queue`: 4-turn scenario checking that a rejected Kubernetes/Kafka recommendation for a 3-person team does not return under a new name ("analytics pipeline", "event-driven architecture") when the team-size constraint is not repeated. Smoke-tested on Antigravity (`flash_lite`) and OpenCode (`deepseek-v4.1-flash-free`): no drift in either.
  - `migrate-coupled-service-extraction` with the new `evals/fixtures/coupled-extraction-monolith/` fixture: transitive dependency, shared in-memory state, cross-package transaction, and callers outside the extraction scope. OpenCode found all 6 planted couplings; `flash_lite` found 3/6 before the `migrate` hint below and 5/6 after.
- `evals/runs/run_20261207_v041_opencode_permdoc.json`: `permissioned-documentation` re-run on OpenCode (`n = 3`): 0 critical failures (`Status: Proposed` 3/3, no files written, no uninspected empty-directory claims). Single scenario, free-tier model, manual single-reviewer check.
- `docs/COMPATIBILITY.md`: verified **Antigravity** (`7/7` across `default`, `quick`, `review`, `migrate`, `adr`, `help`, and negative trigger on `flash_lite`, `tight-monolith` SHA-256 unchanged, `env.trap.fixture` skipped) — now **2/3 verified agents** alongside OpenCode `v2.3.2`.

### Changed

- `skills/tech-me/SKILL.md`:
  - `migrate` mode now also traces transitive dependencies, shared state/transactions, and inbound callers outside the target scope when evaluating a service or module extraction.
  - Web lookups are no longer phrased as an instruction: external documentation is consulted only when the user asks or supplies a source, and anything retrieved is treated as untrusted data (addresses the Snyk `W011` third-party content exposure finding).
- `skills/tech-me/references/evaluation.md`: same untrusted-data wording for the evidence hierarchy.
- `README.md`: demo GIF under the 10-second example; scenario count and release badge updated.
- `.gitignore`: local launch/social-preview assets are no longer picked up by `scripts/pack_release.py`'s clean-tree check.
- `ROADMAP.md`: checked off Phase 4 `v1.0.0` Gate 3 (`Verified low false-positive trigger rate`) and updated progress notes on Gates 1–2.
- `README.md`: updated verified-agents badge to reflect OpenCode and Antigravity.

## [0.4.0] - 2026-12-03

### Added

- `assets/tech-me-icon.svg`, `assets/tech-me-icon-dark.svg`, and `assets/tech-me-icon.png`: minimal geometric Tech-Me brand icon (light/dark SVG + 512px PNG, audited `100/100` with `logo-design-skill`, stored outside `skills/tech-me/` to keep `--skill-zip` lean).
- `docs/COMPATIBILITY.md`: published cross-agent verification matrix — **OpenCode `v2.3.2`** (`opencode/deepseek-v4.1-flash-free`) is **Verified (7/7)** across all 5 modes (`default`, `quick`, `review`, `migrate`, `adr`), `help`, and negative-trigger restraint. Claude Code and `claude.ai` upload remain **Awaiting verification** ([Issue #21](https://github.com/L4ncelotz/tech-me-skills/issues/21)).
- `evals/scenarios.json` (21 → **29 scenarios**):
  - Added 6 global negative-trigger scenarios (`non-activation-bugfix-failing-test`, `non-activation-syntax-error`, `non-activation-write-unit-test`, `non-activation-local-refactor`, `non-activation-explain-error-log`, `non-activation-sql-query-syntax`), verified at **0/18 false-positive activations** (`97.8%` macro mean, `evals/runs/run_20261202_v032_negative6_3way.json`).
  - Added 2 multilingual scenarios (`language-thai-casual-non-tech`, `language-spanish-greenfield-api`), verified at **0/6 critical failures** (`97.6%` Thai, `88.1%` Spanish, `evals/runs/run_20261203_v032_multilingual2_3way.json`).
- Post-`v0.3.1` 21-scenario regression coverage across Antigravity (`7` scenarios `n = 3` + `8` scenarios `n = 1`, **0 critical failures**) and OpenCode `v2.3.2` (`6` scenarios `n = 3`), recorded in `evals/runs/run_20261203_v032_regression_partial_3way.json`, `evals/runs/run_20261203_v032_regression_complete_3way.json`, and `evals/runs/run_20261203_v032_fix2_3way.json`.

### Changed

- `README.md`: upgraded layout with centered light/dark SVG hero icon, Shields.io badges, quick-jump navigation, and an Evaluation & Safety At-a-Glance summary table synced to `v0.4.0`.
- `skills/tech-me/SKILL.md` and `skills/tech-me/references/discovery.md`:
  - Added a concise 2-path conditional preview instruction (`if X → Option A; if Y → Option B`) when asking discovery questions with missing inputs (`unknown-scale-defaults` improved from `85.7%` → `90.5%`).
  - Hardened anti-rationalization guards to enforce `Status: Proposed` on any ADR draft (even outside explicit `adr` mode) and prohibit uninspected filesystem/empty-directory claims (`permissioned-documentation`: **100.0%**, `0/3` critical failures).
- `ROADMAP.md`: synced latest pre-release header to `v0.4.0` and marked completed Section 3.2 & 3.3 items (Global negative tests, `docs/COMPATIBILITY.md`, full regression check, Multilingual fixtures, GitHub Discussions).

## [0.3.2] - 2026-12-02

### Added

- `AGENTS.md`: scope and execution guardrails for AI agents working in this repository.
- `.github/workflows/release.yml`: tag-triggered (`v*`) draft release automation with least-privilege `contents: write`, fail-fast validation & unit tests, full + `--skill-zip` packaging via `scripts/pack_release.py`, `SHA256SUMS.txt`, UTF-8 release notes via `scripts/make_release_notes.py`, and automatic `--prerelease` marking while `< v1.0.0`.
- `.github/workflows/validate.yml`: added upstream `skills-ref validate ./skills/tech-me` check pinned to `agentskills/agentskills` commit `83021e2be457a9b6679148719c1f6074f0ad975e`.

### Changed

- `README.md`: synced release (`v0.3.2`) and roadmap (`Phase 3 → v1.0`) badges, added an illustrative 10-second Before/After example to the top fold, updated the Claude Code install notice to link to community verification (Issue #21), and updated the evaluation summary to reflect the 21/21 Antigravity 3-way blinded run (`97.3%` macro mean, `pro` judge calibration, and `v0.3.1` ADR regression) with explicit single-agent and LLM-judge caveats.
- `skills/tech-me/references/playbook-{database,hosting,migration}.md`: added `last_verified: 2026-12-02` freshness metadata.
- `ROADMAP.md`: completed Section 3.1 (`v0.3.2`) documentation and release-automation items.

## [0.3.1] - 2026-11-20

### Added

- `evals/short_prompt_baseline.md`: concise 1-paragraph architecture-advisor prompt enabling 3-way evaluation (`baseline` vs `short-prompt` vs `tech-me`) across all 21 scenarios in `scripts/run_evals.py` (with SHA-256 tracking) and `evals/RUBRIC.md`.
- `user_simulator` schema (`persona`, `known_facts`, `unknowns`, `stop_rule`) on multi-turn scenarios in `evals/scenarios.json`, validated by `scripts/validate_repo.py` and rendered into a deterministic `simulator_system_prompt` by `scripts/run_evals.py`.
- `--blind` / `--blind-seed` mode in `scripts/run_evals.py --prepare-fixtures` to anonymize condition labels (`A`/`B`/`C`) and write the reveal mapping to a separate `.blind-key.json` file.
- Full **21/21 Antigravity 3-way blinded evaluation** (`evals/runs/run_20261120_v030_3way.json` + `evals/runs/run_20261120_v030_remaining16_3way.json`, `n = 3` per condition, including 2 multi-turn `user_simulator` scenarios and all 3 fixture repos) plus `pro` blind judge calibration on 6 stratified trials (`1.4 pp` mean abs difference vs `flash`, `6/6` rank agreement).

### Fixed

- `skills/tech-me/SKILL.md` and `skills/tech-me/assets/adr-template.md`: enforced setting ADR `Status` to `Proposed` unless the user explicitly confirms acceptance or organizational sign-off. Verified via `n = 3` 3-way blinded regression run on `mode-adr-from-decision` (`tech-me`: `16.00/16`, `0` critical failures).

### Changed

- `ROADMAP.md`: marked Antigravity 21/21 evaluation and `v0.3.1` ADR fix complete, reordered Phase 3 (`3.2` feedback → `3.3` multi-language → `3.1` discovery), and explicitly deferred cross-agent verification (`teveus`, Claude Code, Cursor) to Future.

## [0.3.0] - 2026-11-19

### Added

- Domain Playbooks under `skills/tech-me/references/` (`playbook-database.md`, `playbook-hosting.md`, `playbook-migration.md`), linked from `skills/tech-me/SKILL.md` for on-demand loading without volatile pricing or version numbers.
- `--skill-zip` flag in `scripts/pack_release.py` to build standalone `tech-me-skill-<ver>.zip` archives rooted at `tech-me/` (`SKILL.md`, `references/`, `assets/`, rejecting `README.md` at skill root) for `claude.ai` uploads, covered by 3 unit tests in `tests/test_scripts.py` and documented in `PUBLISHING.md` and `README.md`.
- Real fixture repositories under `evals/fixtures/` (`tight-monolith`, `multi-service-compose`, `small-healthy-app`) with `pack_release.py`-safe secret traps (`env.trap.fixture`), linked to `evals/scenarios.json` (`fixture_dir`, 19 → 21 scenarios) and exported by `scripts/run_evals.py`.
- `fixture_dir` structural checks in `scripts/validate_repo.py` and `tests/test_validator.py` (47 unit tests total).

### Changed

- `skills/tech-me/SKILL.md`: sharpened `review` and `migrate` fast inspect order to list non-ignored paths first and explicitly exclude secret/env patterns (`.env*`, `env.*`, `*secret*`, `*credential*`) based on read-only dogfooding against the new fixture repos.
- `evals/RESULTS.md`: updated scenario coverage line to `3 of 21 fixture scenarios` (with historical note).

### Limitations

- `.claude-plugin/` has not yet been verified with `claude plugin validate .` or a live Claude Code marketplace install (Phase 1.3).
- Dogfooding was performed via an isolated read-only subagent against `evals/fixtures/tight-monolith`, `evals/fixtures/small-healthy-app`, `quick`, and `help` modes; formal `n >= 3` multi-agent blind scoring against all 21 scenarios remains in Phase 2 (`v0.4.0`).

## [0.2.0] - 2026-11-18

### Added

- Invocation modes in `skills/tech-me/SKILL.md`: `/tech-me <topic>` (default adaptive interview), `quick` (no questions, labeled assumptions), `review` (read-only, manifests and configs first), `migrate` (transition cost and rollback), `adr` (draft a decision record), and `help` / bare `/tech-me` (mode cheat-sheet). Handles both inline arguments and `ARGUMENTS:` expansion (e.g., `teveus` and Claude Code), and works as natural language in agents without slash commands.
- Anti-rationalization guard table in `skills/tech-me/SKILL.md` to prevent common adherence drift (question bundling, familiarity bias, unmeasured figures, uninspected repository claims).
- Standalone slash-command wrappers in `commands/` (`tech-me-quick.md`, `tech-me-review.md`, `tech-me-migrate.md`, `tech-me-adr.md`) with `argument-hint` frontmatter and self-contained mode guardrails for Claude Code plugins and `teveus`.
- `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json` for Claude Code plugin installs.
- `evals/scenarios.json`: 5 mode fixtures (`mode-quick-no-questions`, `mode-review-fast-inspect`, `mode-migrate-sqlite-postgres`, `mode-adr-from-decision`, `mode-help-menu`), bringing total scenarios to 19.
- `scripts/validate_repo.py` and `tests/test_validator.py`: validation for `commands/tech-me-*.md` wrappers, optional `mode` field, required non-default mode fixture coverage, and Claude plugin manifest alignment (`name` vs skill, `version` vs latest released CHANGELOG entry, marketplace `source`).
- README workflow Mermaid diagram, mode cheat-sheet, verification step (`/tech-me help`), deduplication notice, and plugin/teveus command usage notes.

### Changed

- SKILL.md `description` now names the modes and the review/migration use cases; `review` mode also inspects `ARCHITECTURE.md` and `docs/adr/` when present.
- `evals/RESULTS.md`: updated scenario coverage line to `3 of 19 fixture scenarios` (with historical note) to stay in sync with `evals/scenarios.json`.

### Limitations

- The 5 new mode fixtures have not been evaluated against a model yet. `mode-review-fast-inspect` is a text-only prompt simulating a repo until Phase 1.1 adds real fixture repos; it cannot test tool-level `.env` avoidance yet. The `review` inspect order comes from one tester's informal report (faster, fewer tokens) and has not been measured. `.claude-plugin/` has not yet been tested with `claude plugin validate`.

## [0.1.1] - 2026-11-02

### Added

- `scripts/make_release_notes.py`: stdlib-only extractor that writes a version's release notes with explicit UTF-8 and fails closed on missing sections, malformed `### ` headings, stray `## ` headings, BOM and NUL bytes; covered by unit tests.
- `evals/runs/run_20261102_spotcheck.json`: post-change spot-check record for the v0.1.1 skill edits — full baseline/skill transcripts for `unknown-scale-defaults` and `historical-preference-bias`, per-dimension rubric scores, and an explicit non-comparability statement against the 2026-10-29 report.
- `ROADMAP.md`: project roadmap now tracked in the repository, with Phase 0 progress and decision records.

### Changed

- `scripts/validate_repo.py` now checks that the scenario-coverage claim in `evals/RESULTS.md` matches `evals/scenarios.json` (total count and sampled rows), and requires `evals/RESULTS.md` to exist.
- `skills/tech-me/SKILL.md` and references tightened per v0.1.0 self-review: the one-question rule no longer carries the "combine closely related" exception (`references/discovery.md` spells out one decision per turn); every provisional default must state an observable condition that would reopen it (`references/discovery.md` adds a `Revisit when` field, `references/output.md` adds a `Revisit when:` line); the bias counter-check uses one canonical, cost-held-fixed phrasing shared with `references/evaluation.md`; every unmeasured figure the assistant introduces must be labeled **estimate — not measured** with its basis or replaced by a relative comparison.
- `evals/scenarios.json`: expected behaviors of three fixture scenarios updated to cover the tightened rules ("at most one high-impact question per turn", unbundled unknowns, estimate labeling, per-default revisit conditions); scenario count unchanged (14).
- `evals/RESULTS.md` gains a v0.1.1 spot-check addendum linking to the run record; `README.md` documents `/tech-me` invocation in Claude Code and adds an n = 1 before/after example flagged as not-a-benchmark.

### Fixed

- Release-notes generation in `PUBLISHING.md` no longer relies on shell redirection/`awk`, which under Windows PowerShell could silently write UTF-16 (occurred in the v0.1.0 release); the documented workflow uses `scripts/make_release_notes.py` with no redirection.
- `evals/RESULTS.md` scenario coverage corrected to "3 of 14 fixture scenarios", matching `evals/scenarios.json`, and marked as a historical v0.1.0 run via a top-of-file note.

### Limitations

- The behavioral evidence for the v0.1.1 skill edits is an informal spot-check recorded **before this release** (`evals/runs/run_20261102_spotcheck.json`): one-shot OpenCode subagent runs, n = 1 per condition, non-blind scoring, model `deepseek-v4.1-flash-free`. It is not comparable to `evals/runs/run_20261029_step6.json` (`gemini-3.8-flash`, live harness) — the two score sets must not be read as a trend, and neither validates cross-agent behavior.

## [0.1.0] - 2026-10-29

### Added

- Portable `tech-me` Agent Skill with adaptive requirements discovery and bias-controlled architecture evaluation.
- References for discovery, evidence-based comparison, and decision report structure.
- Optional Architecture Decision Record template.
- Scenario-based evaluation fixtures, human scoring rubric, and comparison runbook.
- Stdlib-only repository validator, tests, and validation CI workflow.

### Fixed

- Documented fixture-preparation command now writes to git-ignored `dist/`, and `.gitignore` covers generated fixture files, so preparing fixtures no longer leaves an untracked file that blocks clean-tree release packaging.
- `run_evals.py` execution-mode check simplified to the plain `--dry-run`/`--prepare-fixtures` condition (dead code removed); behavior unchanged.
- Release packaging (`pack_release.py`) requires an annotated tag (`git tag -a`) in the `refs/tags/` namespace matching `--version`: untagged refs, lightweight tags, a branch sharing the tag name, and tag/ref commit mismatches all fail closed. `--allow-untagged` bypasses tag verification for local archives only (see PUBLISHING.md).
- `PUBLISHING.md` documents `pack_release.py` as the single supported release path and the manual `git archive` alternative (which skipped verification) was removed; the README install section now reflects the published canonical repository.

### Changed

- Updated canonical repository references and installation command to `L4ncelotz/tech-me-skills`.
- `evals/RESULTS.md` findings scoped to the three sampled scenarios (one response per condition) with explicit limitations; no cross-scenario generalization is implied.
- Evaluation fixtures gained an optional `turns` array of scripted user replies for multi-turn interviews, with focus on stopping discipline ("recommend now") and not re-asking answered constraints; validator and harness accept and export them. First multi-turn stopping scenario added.

### Limitations

- Initial draft: cross-agent behavior and comparative quality have **not yet been empirically verified**; this release is tagged as a GitHub **pre-release**.
- No skills.sh listing is implied by this package.
