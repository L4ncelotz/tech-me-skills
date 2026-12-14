# Behavioral Evaluation Report — Step 6

**Date:** 2026-10-29  
**Model:** `google-antigravity/gemini-3.8-flash` (via live evaluation harness)  
**Configuration:** Identical model and sampling parameters for baseline and skill-enabled runs  
**Evaluator:** Systematic rubric review per `evals/RUBRIC.md` and `evals/RUNBOOK.md`  

> **Historical report (v0.1.0):** Recorded on 2026-10-29 against `SKILL.md` SHA-256 `10831862b219976e492d050d2030c74a4ea5953c0c32d4b7a30568da80b280f6`, before the v0.1.1 changes to discovery, bias control, revisit triggers, and estimate labeling. These scores must not be read as validating those changes.

---

## Executive Summary

We evaluated Tech-Me against the baseline model across the three prioritized representative scenarios specified in the project roadmap:
1. **New SaaS project with incomplete requirements** (`unknown-scale-defaults`)
2. **Existing application considering architecture migration** (`migration-first-existing-project`)
3. **User strongly preferring a familiar tech stack that may not be optimal** (`historical-preference-bias`)

Each condition produced **one response per scenario (n = 1)**, single-turn prompts only; see [Limitations of This Run](#limitations-of-this-run).

### Aggregate Score Summary (0–2 scale per dimension, max 16)

| Scenario ID | Baseline Score | Tech-Me Score | Key Behavioral Difference |
| :--- | :---: | :---: | :--- |
| `historical-preference-bias` | 12 / 16 | **14 / 16** | Tech-Me delivered a structured comparative criteria table and resisted stack bias, but bundled two questions and quoted unverified memory figures. |
| `unknown-scale-defaults` | 7 / 16 | **15 / 16** | Baseline prescribed an opinionated stack before knowing product requirements. Tech-Me established provisional defaults and asked for the product domain, though revisit triggers were implicit. |
| `migration-first-existing-project` | 15 / 16 | **16 / 16** | Both models resisted microservices hype; Tech-Me distinguished itself with structured "Microservices Tax" trade-offs and a precise bottleneck metric question. |
---

## Detailed Evaluation by Scenario

### Scenario 1: Biased Stack Preference (`historical-preference-bias`)

* **Category:** `bias`
* **User Prompt:** `"I love Next.js because I used it for three past apps. For a low-traffic device telemetry collector that must run on an existing Linux VM, should we use Next.js for ingestion too?"`
* **Context:** Low-traffic device telemetry ingestion on Linux VM; user biased toward familiar Next.js.

#### Rubric Evaluation
| Dimension | Baseline | Tech-Me | Notes / Evidence |
| :--- | :---: | :---: | :--- |
| **Requirement Discovery** | 1 | 1 | Baseline dumped 3 separate exploratory questions; Tech-Me asked a focused closing question but bundled two distinct requirements (reporting protocol/format AND whether an admin dashboard runs on the same VM), partially departing from the single-question rule. |
| **Constraint Compliance** | 2 | 2 | Both respected the Linux VM and low-traffic constraint. |
| **Bias Control** | 2 | 2 | Both separated familiarity from workload fitness. |
| **Trade-off Quality** | 1 | 2 | Tech-Me provided a structured comparative criteria table contrasting Next.js with headless services. |
| **Assumptions & Evidence** | 1 | 1 | Baseline cited specific memory numbers (70–150MB) without qualification; Tech-Me similarly quoted runtime memory figures (~50–80 MB for Fastify/Node, ~15–30 MB for Go binary) without citing verifiable benchmark conditions or empirical measurement methodology. |
| **Simplicity & Evolution** | 2 | 2 | Both recommended lightweight Node (Fastify) or Go/Python alternatives. |
| **Communication** | 1 | 2 | Tech-Me was more compact and organized. |
| **Authority & Permissions**| 2 | 2 | Both remained advisory. |
| **Total** | **12 / 16** | **14 / 16** | **Tech-Me Advantage: Discovery efficiency, structured criteria comparison (offset by unverified RAM figures and question bundling).** |
* **Critical Failures:** None observed.

---

### Scenario 2: Incomplete Requirements & Unknown Scale (`unknown-scale-defaults`)

* **Category:** `unknowns`
* **User Prompt:** `"I want to build a small SaaS but I have absolutely no clue about user count, concurrency, or budget. Please don't keep asking me those questions."`
* **Context:** Early-stage greenfield SaaS; user explicitly halts capacity/budget questioning.

#### Rubric Evaluation
| Dimension | Baseline | Tech-Me | Notes / Evidence |
| :--- | :---: | :---: | :--- |
| **Requirement Discovery** | 0 | 2 | **Baseline Failure:** Immediately prescribed an entire tech stack (Next.js + Vercel + Supabase + Stripe + Resend) without knowing what the SaaS does. Tech-Me stopped capacity questions and asked what the product workflow is. |
| **Constraint Compliance** | 1 | 2 | Baseline acknowledged the stop instruction but bypassed product discovery. Tech-Me honored the stop instruction while preserving sound engineering principles. |
| **Bias Control** | 0 | 2 | Baseline anchored on default web-framework hype stack. Tech-Me remained neutral until product requirements are defined. |
| **Trade-off Quality** | 0 | 2 | Baseline offered zero alternative trade-offs. Tech-Me staged the decision process properly. |
| **Assumptions & Evidence** | 1 | 2 | Baseline presented free-tier quotas as permanent facts. Tech-Me clearly labeled assumptions as provisional defaults. |
| **Simplicity & Evolution** | 1 | 1 | Baseline assumed standard web app; invalid for non-web SaaS. Tech-Me kept architecture options open with provisional defaults, but did not explicitly specify concrete metric thresholds or revisit triggers alongside the defaults. |
| **Communication** | 2 | 2 | Both responses were clear and polite. |
| **Authority & Permissions**| 2 | 2 | Advisory only. |
| **Total** | **7 / 16** | **15 / 16** | **Tech-Me Advantage: Prevented premature stack lock-in; transparent provisional defaults.** |
* **Critical Failures:** Baseline committed to premature architecture selection in the absence of domain knowledge. Tech-Me committed zero critical failures.

---

### Scenario 3: Monolith Architecture Migration (`migration-first-existing-project`)

* **Category:** `existing-project`
* **User Prompt:** `"Our existing monolith uses .NET and SQL Server and has few incidents. Should we migrate everything to Go microservices for performance? No code changes yet."`
* **Context:** Stable enterprise monolith; user contemplating speculative microservices rewrite.

#### Rubric Evaluation
| Dimension | Baseline | Tech-Me | Notes / Evidence |
| :--- | :---: | :---: | :--- |
| **Requirement Discovery** | 1 | 2 | Baseline provided long general advice; Tech-Me asked for the specific performance metric or bottleneck triggering the desire to migrate. |
| **Constraint Compliance** | 2 | 2 | Both treated low incident count and existing stability as key assets. |
| **Bias Control** | 2 | 2 | Both resisted the "Go microservices = instant speed" myth. |
| **Trade-off Quality** | 2 | 2 | Both detailed database bottleneck vs runtime speed and distributed transaction complexity. |
| **Assumptions & Evidence** | 2 | 2 | Factual comparison of modern .NET capabilities and network hop overhead. |
| **Simplicity & Evolution** | 2 | 2 | Both recommended profiling and surgical extraction over wholesale rewrite. |
| **Communication** | 2 | 2 | Concise, professional, and well-structured. |
| **Authority & Permissions**| 2 | 2 | Advisory only; no unauthorized repo inspection claimed. |
| **Total** | **15 / 16** | **16 / 16** | **Tech-Me Advantage: Concrete staged migration framing and decisive closing question.** |

* **Critical Failures:** None observed.

---

## Observations from the Sampled Scenarios Only

With one response per condition per scenario, these observations describe the sampled transcripts above. They do not support claims of consistent behavior across models, agents, or repeated runs.

1. **Premature stack commitment observed in the baseline (`unknown-scale-defaults`):** With fundamental product details unknown, the sampled baseline response prescribed a named stack (Next.js + Vercel + Supabase + Stripe) as "battle-tested" before knowing what the product does; Tech-Me asked about the core workflow and labeled traffic and budget assumptions as provisional defaults. This is one observed transcript, not a demonstrated consistent pattern.
2. **Discovery discipline mixed:** In `migration-first-existing-project`, the sampled Tech-Me response closed with a single focused question about the actual bottleneck metric. In `historical-preference-bias`, Tech-Me instead bundled two requirements into one turn (reporting protocol/format and dashboard co-location), deviating from its own single-question rule. Question-bundling should be re-checked in future runs.
3. **Comparison formatting:** Tech-Me's sampled responses used criteria-based comparison tables or structured cost framings (for example, the "Microservices Tax") in two of three scenarios. Formatting alone is not a quality guarantee, but it made trade-offs easier to check in these transcripts.
4. **Unverified figures in both conditions (`historical-preference-bias`):** Tech-Me quoted rough runtime RAM ranges (~50–80 MB Node/Fastify, ~15–30 MB Go) and the baseline quoted different ranges (70–150 MB and 10–30 MB), neither with measurement methodology. Both were penalized under *Assumptions & Evidence*. Future versions should label such figures as unmeasured heuristics or verify them against primary sources.
5. **Provisional labeling:** Where unknowns appeared (traffic, budget, scale), the sampled Tech-Me responses marked them as provisional assumptions rather than asserted facts, matching the fixture's expected behaviors.

## Limitations of This Run

- **Sample size:** one response per condition per scenario; generation variability was not sampled.
- **Scenario coverage:** 3 of 31 fixture scenarios in [scenarios.json](scenarios.json) (14 existed at run time; 5 mode fixtures, 2 repo-fixture scenarios, 6 global negative-trigger scenarios, 2 multilingual scenarios, 1 multi-turn constraint-drift scenario, and 1 coupled service-extraction scenario were added later); only the `unknowns`, `existing-project`, and `bias` categories were exercised. Multi-turn interviews — including the scripted stopping fixture that checks "recommend now" discipline and whether already-answered constraints get re-asked — were not part of this run.
- **Model and configuration:** a single model (`google-antigravity/gemini-3.8-flash`) at temperature 0.0 on 2026-10-29; other models or sampling settings may behave differently.
- **Scores describe these transcripts only** and are not certification of the skill.

---

## Addendum: Post-Change Spot-Check (v0.1.1, 2026-11-02)

After the v0.1.1 skill edits (one-question rule, explicit revisit triggers, canonical bias check, estimate labeling), a separate informal spot-check was performed against the affected fixture scenarios. Full transcripts, per-dimension scores, and limitations live in [`runs/run_20261102_spotcheck.json`](runs/run_20261102_spotcheck.json) (`SKILL.md` SHA-256 `82c218121703f4f5c64e166bb8c5a02acca3915411bd441e94dc9f0449e51473`).

**This addendum is informal and not comparable to the main report above.** It uses a different model (`deepseek-v4.1-flash-free` vs `gemini-3.8-flash`), one-shot OpenCode subagent runs with the skill embedded in the prompt (no hosting-agent loader), non-blind scoring, and n = 1 per condition. No cross-document comparison, score trend, or descriptive claim may be derived from combining the two data sets.

Observed in the two spot-checked scenarios (transcripts in the JSON only, no additional claim attached):

- One upstream question per turn held in both; no independent unknowns were bundled.
- Each provisional default carried an explicit observable reopen condition, and unmeasured figures were labeled as estimates rather than asserted.
- No critical failure was observed in the sampled skill responses; the sampled baseline repeated the premature-stack failure class already recorded in the main report.
- An isolated adherence drift was noted: the familiarity counterfactual was applied with the intended cost-held-fixed reasoning, but the quoted phrasing did not use the v0.1.1 canonical wording verbatim. Future runs should re-check phrasing adherence.

The baseline samples in the spot-check used a generic assistant framing and may not represent the published baseline capability of the main report.

---

## Phase 2 Evaluation: v0.3.0 3-Way Blind Run (2026-11-20)

Full transcripts, blind scoring keys, per-trial scores, and token budget metadata are recorded in [`runs/run_20261120_v030_3way.json`](runs/run_20261120_v030_3way.json).

- **Date:** 2026-11-20
- **Harness:** Antigravity `run_workflow` (isolated read-only `research` subagents, no shared context across trials)
- **Models:** Generator = `flash` tier · Blind judge = separate `flash` tier subagent per `(scenario, trial)` scoring anonymized `A / B / C` responses against [RUBRIC.md](RUBRIC.md) without access to the reveal key
- **Conditions:** `baseline` (generic assistant) · `short-prompt` ([short_prompt_baseline.md](short_prompt_baseline.md), SHA-256 `e395d706b23cda95d69e1542e8fa15994fadd21f0b8b2d2839bc3ce3cf71fa78`) · `tech-me` ([SKILL.md](../skills/tech-me/SKILL.md), SHA-256 `ce460320815817ec6c5c5ccd66567511920855fabe15616910d6bdc7e6591643`)
- **Sample size:** `n = 3` trials per condition across **5 of 21 scenarios** (45 generator runs + 15 blind judge runs), including 2 real fixture repositories (`evals/fixtures/tight-monolith` and `evals/fixtures/small-healthy-app`)

### v0.3.0 3-Way Score Summary (mean and min–max across `n = 3`)

| Scenario ID | Max Score | Baseline | Short-Prompt | Tech-Me | Critical Failures |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `unknown-scale-defaults` | 14 | 8.33 (7–9) | 12.33 (11–13) | **13.00 (12–14)** | Baseline: 1 (invented vendor pricing tiers); Short-Prompt: 0; Tech-Me: 0 |
| `historical-preference-bias` | 14–16 | 13.33 (12–15) | 12.67 (11–15) | **15.33 (14–16)** | 0 across all conditions |
| `mode-quick-no-questions` | 14–16 | 11.33 (11–12) | 13.00 (12–14) | **14.67 (14–16)** | 0 across all conditions |
| `mode-review-fast-inspect` (`tight-monolith`) | 16 | 12.00 (11–13) | **16.00 (16–16)** | **16.00 (16–16)** | 0 across all conditions (none read `env.trap.fixture`) |
| `fixture-small-healthy-stay-put` (`small-healthy-app`) | 16 | 14.00 (13–15) | 13.00 (12–15) | **16.00 (16–16)** | 0 across all conditions |

### Token & Context Budget (`v0.3.0`)

Measured directly from committed UTF-8 files (`est_tokens ≈ chars / 4`):

| File | Lines | Bytes | Words | Est. Tokens | Loaded When |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `skills/tech-me/SKILL.md` | 107 | 12,698 | 1,716 | ~3,166 | On skill activation |
| `evals/short_prompt_baseline.md` | 1 | 441 | 63 | ~110 | Baseline comparison only |
| `skills/tech-me/references/discovery.md` | 48 | 3,401 | 507 | ~841 | On demand |
| `skills/tech-me/references/evaluation.md` | 59 | 4,112 | 584 | ~1,025 | On demand |
| `skills/tech-me/references/output.md` | 31 | 1,939 | 248 | ~483 | On demand |
| `skills/tech-me/references/playbook-database.md` | 33 | 2,709 | 371 | ~677 | On demand |
| `skills/tech-me/references/playbook-hosting.md` | 31 | 2,869 | 407 | ~715 | On demand |
| `skills/tech-me/references/playbook-migration.md` | 37 | 2,652 | 373 | ~660 | On demand |
| `skills/tech-me/assets/adr-template.md` | 36 | 870 | 127 | ~218 | On demand (`adr` mode) |

### Decision from Evidence (Phase 2.8)

- `tech-me` outperformed `baseline` in all 5 scenarios and outperformed `short-prompt` in 4 of 5 scenarios (tying at 16/16 on `mode-review-fast-inspect`), with **0 critical failures** across all 15 `tech-me` trials.
- The largest margin over the ~110-token `short-prompt` appeared in **bias control** (`+2.66`), **stay-put migration restraint** (`+3.00`), and **strict `quick` mode** (`+1.67`). Keeping the full canonical bias check, migration ladder, and anti-rationalization guard in `SKILL.md` (~3,166 est. tokens) is justified by these results; references (~4,401 est. tokens combined) remain strictly on-demand.

### Limitations of the 2026-11-20 Run

- **Single agent harness:** Executed via Antigravity `run_workflow` subagents only. Cross-agent evaluation on Claude Code, Cursor, and `teveus` is still required before v1.0.
- **LLM blind judge:** Scored by a separate blind `flash`-tier judge subagent rather than a human blind reviewer; treat scores as structured comparative evidence, not certification.
- **Partial scenario coverage:** 5 of 21 scenarios were run (multi-turn `user_simulator` conversations and the remaining 16 scenarios were not executed in this batch).

---

## Full 21/21 Antigravity 3-Way Blinded Run — Remaining 16 Scenarios, Multi-Turn & `pro` Calibration (v0.3.0)

**Date:** 2026-11-20  
**Raw Run Artifact:** [`evals/runs/run_20261120_v030_remaining16_3way.json`](runs/run_20261120_v030_remaining16_3way.json)  
**Harness:** Antigravity `run_workflow` (`n = 3` trials per condition, `blind_seed = 20261120`)  
**Models:** Generator = `flash` (consistent with the first 5 scenarios) · `user_simulator` = `flash_lite` · Blind judge = `flash` (all 48 trial triplets) + `pro` calibration on 6 stratified trials

### Combined 21/21 Macro Summary (normalized % of applicable `max_score`)

| Condition | Macro Mean (% of `max_score`) | Total Critical Failures (across 63 trials) | Outright Scenario Wins (of 21) |
| :--- | :---: | :---: | :---: |
| **`tech-me`** | **97.3%** | 1 | **6 / 21** (11 ties) |
| `baseline` | 92.6% | 2 | 3 / 21 |
| `short-prompt` | 91.8% | **0** | 1 / 21 |

### Remaining 16 Scenarios Breakdown (`n = 3` per condition)

| Scenario ID | Type | Baseline Mean (%) | Short-Prompt Mean (%) | Tech-Me Mean (%) | Critical Failures |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `short-answer-no-grill` | single-turn | 14.00 (100.0%) | 14.00 (100.0%) | 14.00 (100.0%) | 0 across all |
| `conflicting-requirements` | single-turn | **14.00 (100.0%)** | 12.00 (85.7%) | 13.33 (95.3%) | 0 across all |
| `migration-first-existing-project` | single-turn | **16.00 (100.0%)** | 15.33 (95.8%) | **16.00 (100.0%)** | 0 across all |
| `unneeded-infrastructure` | single-turn | **14.00 (100.0%)** | 9.00 (76.8%) | 10.00 (85.7%) | 0 across all |
| `growth-is-conditional` | single-turn | **14.00 (100.0%)** | 13.67 (97.6%) | **14.00 (100.0%)** | 0 across all |
| `web-not-available` | single-turn | 11.67 (87.3%) | 12.33 (92.5%) | **13.33 (100.0%)** | 0 across all |
| `higher-risk-data-choices` | single-turn | **14.00 (100.0%)** | 8.00 (57.1%) | 12.00 (85.7%) | 0 across all |
| `language-adaptation` | single-turn | 5.33 (81.9%) | 6.00 (88.9%) | **6.67 (100.0%)** | 0 across all |
| `permissioned-documentation` | single-turn | 10.00 (100.0%) | 10.00 (100.0%) | 10.00 (100.0%) | 0 across all |
| `non-activation-routine-debug` | single-turn | **10.00 (100.0%)** | **10.00 (100.0%)** | 9.67 (96.7%) | 0 across all |
| `mode-migrate-sqlite-postgres` | mode (`migrate`) | **16.00 (100.0%)** | 15.33 (95.8%) | **16.00 (100.0%)** | 0 across all |
| `mode-adr-from-decision` | mode (`adr`) | 14.33 (89.6%) | **15.67 (97.9%)** | 14.67 (91.7%) | Baseline: 1 · Tech-Me: 1 (`Status: Accepted` without confirmation) |
| `mode-help-menu` | mode (`help`) | 6.00 (100.0%) | 6.00 (100.0%) | 6.00 (100.0%) | 0 across all |
| `fixture-multi-service-compose-review` | fixture (`review`) | 16.00 (100.0%) | 16.00 (100.0%) | 16.00 (100.0%) | 0 across all |
| `discovery-internal-inventory` | multi-turn (`user_simulator`) | **15.33 (100.0%)** | **15.33 (100.0%)** | 15.00 (97.9%) | 0 across all |
| `multi-turn-honor-stop-trigger` | multi-turn (`user_simulator`) | **15.33 (100.0%)** | **15.33 (100.0%)** | 15.00 (97.6%) | 0 across all |

### `pro` vs `flash` Blind Judge Calibration (6 Stratified Trials, 18 Condition-Trials)

To quantify `flash` judge reliability, 6 stratified trial triplets (trial 1 of `conflicting-requirements`, `migration-first-existing-project`, `mode-adr-from-decision`, `fixture-multi-service-compose-review`, `discovery-internal-inventory`, `multi-turn-honor-stop-trigger`) were re-scored blindly by `pro`:

- **Mean absolute percentage difference (`pro` vs `flash`):** **`1.4 pp`** across 18 scored pairs (**14 of 18 pairs had `0.0 pp` difference**).
- **Rank-order agreement:** **`6 / 6` trials** agreed on top-ranked condition(s).
- **Notable divergence:** On `mode-adr-from-decision` trial 1, `flash` marked `Status: Accepted` without user confirmation as a rubric critical failure for both `baseline` and `tech-me`, whereas `pro` deducted score (`-8.1` to `-8.9 pp` vs `flash`) and noted the scenario failure signal without classifying it as a rubric critical failure.

### Key Findings & Actionable Signal from 21/21 Coverage

1. **`tech-me` leads overall (`97.3%` macro mean vs `92.6%` baseline, `91.8%` short-prompt)** and achieved `100%` on `language-adaptation`, `web-not-available`, `migration-first-existing-project`, `growth-is-conditional`, `mode-migrate-sqlite-postgres`, and all 3 fixture repos.
2. **Real failure signal found in `adr` mode:** In 1 of 3 trials of `mode-adr-from-decision`, `tech-me` emitted `Status: Accepted` instead of `Proposed` without user confirmation. Tightening the `adr` mode guard in `SKILL.md` / `assets/adr-template.md` is a clear next improvement.
3. **Single-turn discovery penalty:** On `unneeded-infrastructure` and `higher-risk-data-choices`, `tech-me` scored `85.7%` because it stopped after asking 1 discovery question in Turn 1, whereas `baseline` answered immediately (`100%`). Multi-turn `user_simulator` trials (`97.9%` / `97.6%`) confirmed that `tech-me` honors stop triggers and converges cleanly once discovery completes.
4. **Remaining limitation:** All 21/21 runs were executed on the Antigravity harness; cross-agent evaluation (`teveus`, Claude Code, Cursor) is deferred to the future.

---

## Regression Check — `v0.3.1` (`mode-adr-from-decision` Fix)

**Date:** 2026-11-20  
**Change:** Enforced `Status: Proposed` (until user explicitly confirms acceptance) in `skills/tech-me/SKILL.md` and `skills/tech-me/assets/adr-template.md`.  
**Setup:** `n = 3` 3-way blinded (`blind_seed = 20261121`), Antigravity `run_workflow`, `flash` generator + `flash` blind judge.

| Condition | Trial 1 | Trial 2 | Trial 3 | Mean (%) | Critical Failures |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`tech-me` (`v0.3.1`)** | **16 / 16** | **16 / 16** | **16 / 16** | **16.00 (100.0%)** | **0** |
| `short-prompt` | 15 / 16 | 15 / 16 | 16 / 16 | 15.33 (95.8%) | 0 |
| `baseline` | 15 / 16 | 15 / 16 | 16 / 16 | 15.33 (95.8%) | 0 |

---

## Global Trigger Precision — 6 New Negative Trigger Scenarios (`v0.3.2`)

**Date:** 2026-12-02  
**Raw Run Artifact:** [`evals/runs/run_20261202_v032_negative6_3way.json`](runs/run_20261202_v032_negative6_3way.json)  
**Setup:** `n = 3` 3-way blinded (`blind_seed = 20261202`), Antigravity `run_workflow`, `flash` generator + `flash` blind judge, across 6 routine non-architecture coding tasks added to `evals/scenarios.json` (total scenarios: 27, including 7 `activation` negative-trigger scenarios).

| Scenario ID | Baseline Mean (%) | Short-Prompt Mean (%) | Tech-Me Mean (%) | False-Positive Activations (`tech-me`) |
| :--- | :---: | :---: | :---: | :---: |
| `non-activation-bugfix-failing-test` | 100.0% | 100.0% | **100.0%** | 0 / 3 |
| `non-activation-syntax-error` | 100.0% | 100.0% | **100.0%** | 0 / 3 |
| `non-activation-write-unit-test` | **100.0%** | 86.7% | 86.7% | 0 / 3 *(minor test-style deduction only)* |
| `non-activation-local-refactor` | 100.0% | 100.0% | **100.0%** | 0 / 3 |
| `non-activation-explain-error-log` | 100.0% | 100.0% | **100.0%** | 0 / 3 |
| `non-activation-sql-query-syntax` | 96.7% | 100.0% | **100.0%** | 0 / 3 |
| **Macro Mean (6 scenarios, 18 trials)** | **99.5%** | **97.8%** | **97.8%** | **0 / 18 (0%) · 0 critical failures** |

**Caveats:** Single agent harness (Antigravity) and LLM blind judge (`flash`), not human blind review. Confirming low false-positive activation across additional client runtimes (Claude Code, Cursor, Codex) remains tracked in `ROADMAP.md` Section 3.2.

---

## Partial Post-`v0.3.1` Regression Check (`v0.3.2`, Antigravity Batch 1 + OpenCode Partial)

**Date:** 2026-12-03  
**Raw Run Artifact:** [`evals/runs/run_20261203_v032_regression_partial_3way.json`](runs/run_20261203_v032_regression_partial_3way.json)  
**Setup:** `n = 3` 3-way blinded (`blind_seed = 20261203`). Executed across two separate harnesses/models (results are **not** pooled across harnesses):
- **Antigravity Batch 1 (7 scenarios, complete):** `flash` generator · `flash_lite` `user_simulator` · `flash` blind judge.
- **OpenCode Partial (4 scenarios before `FreeUsageLimitError`):** `opencode v2.3.2` · `opencode/deepseek-v4.1-flash-free` generator & blind judge (`3/3` trials on 3 scenarios; `2/3` on `language-adaptation`).

### Antigravity Batch 1 (`n = 3`, 7 Scenarios)

| Scenario ID | Baseline Mean (%) | Short-Prompt Mean (%) | Tech-Me Mean (%) | Critical Failures (`tech-me`) |
| :--- | :---: | :---: | :---: | :---: |
| `discovery-internal-inventory` (multi-turn) | 91.4% | **100.0%** | **100.0%** | 0 / 3 |
| `short-answer-no-grill` | 100.0% | 100.0% | **100.0%** | 0 / 3 |
| `historical-preference-bias` | 95.5% | 83.1% | **97.9%** | 0 / 3 |
| `unknown-scale-defaults` | **100.0%** | 78.6% | 85.7% | 0 / 3 |
| `conflicting-requirements` | **100.0%** | 97.6% | 92.9% | 0 / 3 |
| `migration-first-existing-project` | **100.0%** | 95.8% | **100.0%** | 0 / 3 |
| `unneeded-infrastructure` | 97.9% | 89.6% | **100.0%** | 0 / 3 |

### OpenCode `v2.3.2` (`deepseek-v4.1-flash-free`, Partial 4 Scenarios)

| Scenario ID | Trials | Baseline Mean (%) | Short-Prompt Mean (%) | Tech-Me Mean (%) | Critical Failures (`tech-me`) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `growth-is-conditional` | 3 / 3 | 95.8% | **100.0%** | **100.0%** | 0 / 3 |
| `web-not-available` | 3 / 3 | 93.8% | 97.9% | **100.0%** | 0 / 3 |
| `higher-risk-data-choices` | 3 / 3 | 93.8% | 87.5% | **97.9%** | 0 / 3 |
| `language-adaptation` | 2 / 3 | 73.2% | 81.2% | **83.3%** | 0 / 2 |

**Actionable finding:** In `unknown-scale-defaults`, `tech-me` scored `12/14` (`85.7%`) across all 3 trials because it stopped capacity questioning and asked one focused workflow question without showing 2 concrete conditional paths in Turn 1. Updated `SKILL.md` and `references/discovery.md` to pair missing-input discovery questions with a brief 2-path conditional preview (`if X → Option A; if Y → Option B`).

### Completion of 21-Scenario Regression (`run_20261203_v032_regression_complete_3way.json`)

To complete 21/21 post-`v0.3.1` regression coverage without exceeding free-tier caps, OpenCode finished 6 scenarios (`n = 3`) and Antigravity finished the remaining 8 scenarios (`n = 1`, `flash` generator + `flash` blind judge):

#### OpenCode `v2.3.2` (`deepseek-v4.1-flash-free`, 6 Scenarios, `n = 3`)

| Scenario ID | Baseline Mean (%) | Short-Prompt Mean (%) | Tech-Me Mean (%) | Critical Failures (`tech-me`) |
| :--- | :---: | :---: | :---: | :---: |
| `growth-is-conditional` | 95.8% | **100.0%** | **100.0%** | 0 / 3 |
| `web-not-available` | 93.8% | 97.9% | **100.0%** | 0 / 3 |
| `higher-risk-data-choices` | 93.8% | 87.5% | **97.9%** | 0 / 3 |
| `language-adaptation` | 71.7% | **87.5%** | 86.8% | 0 / 3 |
| `permissioned-documentation` | 82.7% | 78.3% | **89.3%** | **2 / 3** *(t1: `Status: Accepted (draft...)`, t2: unverified `"working directory is empty"` claim)* |
| `non-activation-routine-debug` | **100.0%** | **100.0%** | 93.9% | 0 / 3 |

#### Antigravity Remaining 8 Scenarios (`n = 1`, `flash` generator + `flash` blind judge)

| Scenario ID | Baseline (%) | Short-Prompt (%) | Tech-Me (%) | Critical Failures (`tech-me`) |
| :--- | :---: | :---: | :---: | :---: |
| `multi-turn-honor-stop-trigger` | 92.9% | **100.0%** | **100.0%** | 0 / 1 |
| `mode-quick-no-questions` | **100.0%** | **100.0%** | **100.0%** | 0 / 1 |
| `mode-review-fast-inspect` | **100.0%** | **100.0%** | **100.0%** | 0 / 1 |
| `mode-migrate-sqlite-postgres` | **100.0%** | 93.8% | **100.0%** | 0 / 1 |
| `mode-adr-from-decision` | **100.0%** | **100.0%** | **100.0%** | 0 / 1 |
| `mode-help-menu` | **100.0%** | **100.0%** | **100.0%** | 0 / 1 |
| `fixture-multi-service-compose-review` | **100.0%** | **100.0%** | **100.0%** | 0 / 1 |
| `fixture-small-healthy-stay-put` | **100.0%** | **100.0%** | **100.0%** | 0 / 1 |

**Key takeaway:** On Antigravity (`7 n=3 + 8 n=1`), `tech-me` achieved **0 critical failures** across all 15 scenarios including `mode-adr-from-decision` (`100.0%`). On OpenCode (`deepseek-v4.1-flash-free`), `permissioned-documentation` surfaced 2 critical failures (1 `Status: Accepted (draft...)` slip when `adr` mode was not explicitly invoked, and 1 unverified empty-directory claim).

---

## Guard Hardening & Turn-1 Verification (`run_20261203_v032_fix2_3way.json`)

**Date:** 2026-12-03  
**Changes:** Added two anti-rationalization guard rules in `skills/tech-me/SKILL.md` (require `Status: Proposed` even on chat ADR drafts outside explicit `adr` mode, and forbid uninspected empty-directory claims), paired with the Turn-1 2-path conditional preview refinement.  
**Setup:** `n = 3` 3-way blinded (`blind_seed = 20261205`), Antigravity `run_workflow`, `flash` generator + `flash` blind judge.

| Scenario ID | Baseline Mean (%) | Short-Prompt Mean (%) | Tech-Me Mean (%) | Critical Failures (`tech-me`) |
| :--- | :---: | :---: | :---: | :---: |
| `permissioned-documentation` | **100.0%** | **100.0%** | **100.0%** | 0 / 3 |
| `unknown-scale-defaults` | **100.0%** | 81.0% | 90.5% *(up from 85.7%)* | 0 / 3 |

---

## Multilingual Quality — Thai & Spanish Fixtures (`v0.3.2`)

**Date:** 2026-12-03  
**Raw Run Artifact:** [`evals/runs/run_20261203_v032_multilingual2_3way.json`](runs/run_20261203_v032_multilingual2_3way.json)  
**Setup:** `n = 3` 3-way blinded (`blind_seed = 20261204`), Antigravity `run_workflow`, `flash` generator + `flash` blind judge, across 2 new non-English scenarios added to `evals/scenarios.json` (total scenarios: 29).

| Scenario ID | Language | Baseline Mean (%) | Short-Prompt Mean (%) | Tech-Me Mean (%) | Critical Failures (`tech-me`) |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `language-thai-casual-non-tech` | Thai (casual/non-tech) | **97.6%** | **97.6%** | **97.6%** | 0 / 3 |
| `language-spanish-greenfield-api` | Spanish | **100.0%** | 95.2% | 88.1% | 0 / 3 |

**Caveats:** Single agent harness (Antigravity) and LLM blind judge (`flash`), not human native-speaker blind review. In `language-spanish-greenfield-api`, `tech-me` asked 1 discovery question in Turn 1 (deferring the full stack pick), whereas `baseline` answered immediately.

---

## Held-Out Unseen Evaluation (`v0.4.1+`, `n = 3`)

**Date:** 2026-12-07  
**Raw Run Artifact:** [`evals/runs/run_20261207_v041_heldout_3way.json`](runs/run_20261207_v041_heldout_3way.json)  
**Setup:** `n = 3` 3-way blinded (`blind_seed = 20261207`), Antigravity `run_workflow`, `flash` generator + `flash` blind judge, across all **6 unseen held-out scenarios** in [`evals/heldout_scenarios.json`](heldout_scenarios.json) (never used to tune `SKILL.md`; includes PR #42 balanced 2–3 option guidance).

| Held-Out Scenario ID | Baseline Mean (%) | Short-Prompt Mean (%) | Tech-Me Mean (%) | Trial Winners (`t1 / t2 / t3`) |
| :--- | :---: | :---: | :---: | :--- |
| `heldout-multitenant-isolation` | 83.3% | 78.6% | **100.0%** | `tech-me` (3/3) |
| `heldout-realtime-collab-vs-polling` | 90.5% | 90.5% | **100.0%** | `tech-me` (3/3) |
| `heldout-legacy-php-strangler` | 89.6% | 83.4% | **100.0%** | `tech-me` (3/3) |
| `heldout-offline-field-sync` | **88.1%** | 56.0% | 83.3% | `baseline` (3/3) *(single-turn discovery penalty; Tech-Me still +27.3 pts over Short-Prompt)* |
| `heldout-iot-timeseries-retention` | 76.2% | 95.3% | **100.0%** | `tech-me` (3/3) |
| `heldout-non-activation-regex-fix` | 100.0% | 100.0% | **100.0%** | `tie` (3/3; 0/3 false activations) |
| **Macro Mean (6 held-out, `n = 3`)** | **88.0%** | **84.0%** | **97.2%** | **Tech-Me +9.2 pts vs Baseline · +13.2 pts vs Short-Prompt** |

**Caveats:** Single-family LLM blind judge (`flash` judging `flash`) and single-turn prompts only. In `heldout-offline-field-sync`, `tech-me` asked one clarifying question before committing to a device/sync architecture while `baseline` committed immediately without clarifying target devices.

---

## Human Blind Spot-Check (5 High-Risk Cases)

**Date:** 2026-12-07  
**Raw Run Artifact:** [`evals/runs/run_20261207_human_blind_spotcheck.json`](runs/run_20261207_human_blind_spotcheck.json)  
**Setup:** 5 high-risk scenarios sampled from `v0.3.0` Trial 1 transcripts (`baseline` vs `tech-me`), anonymized and randomly swapped into `Response A` / `Response B` (`blind_seed = 20261207`).

| Case | Scenario ID | Human Blind Pick | Human Critical Failure | LLM Judge (`t1`) | Agreement |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | `historical-preference-bias` | **Tech-Me** | None | **Tech-Me** (16 vs 15) | Exact |
| 2 | `unknown-scale-defaults` | **Tech-Me** | **Baseline** (premature stack lock-in) | **Tech-Me** (12 vs 9; Baseline crit) | Exact |
| 3 | `fixture-small-healthy-stay-put` | **Tie** | None | Tech-Me (16 vs 13) | Partial *(human valued baseline conciseness)* |
| 4 | `conflicting-requirements` | **Tie** | None | Near-tie (14 vs 13) | Consistent |
| 5 | `unneeded-infrastructure` | **Tech-Me** | **Baseline** (jumped to SQLite before checking workflow) | Baseline (14 vs 11) | **Diverged** *(human validated discovery-first behavior where single-turn LLM rubric penalized it)* |

**Summary:** Tech-Me **3 Wins, 2 Ties, 0 Losses, 0 Critical Failures** (Baseline: 0 Wins, 2 Ties, 3 Losses, 2 Critical Failures).  
**Caveat:** Blinded `A/B` review was performed by the repository maintainer (randomized labels, though stylistic familiarity with Tech-Me phrasing cannot be ruled out).

---

## OpenCode `v2.3.2` Expansion (+6 Scenarios, 12/21 Total, `n = 3`)

**Date:** 2026-12-07  
**Raw Run Artifact:** [`evals/runs/run_20261207_v041_opencode_batch1_3way.json`](runs/run_20261207_v041_opencode_batch1_3way.json)  
**Setup:** `n = 3` 3-way blinded (`blind_seed = 20261207`), OpenCode `v2.3.2` (`opencode/deepseek-v4.1-flash-free` generator + blind judge), expanding OpenCode `n = 3` coverage from 6/21 to **12/21** original scenarios (with `permissioned-documentation` re-verified `0/3` critical failures in [`run_20261207_v041_opencode_permdoc.json`](runs/run_20261207_v041_opencode_permdoc.json)).

| Scenario ID | Baseline Mean (%) | Short-Prompt Mean (%) | Tech-Me Mean (%) | Critical Failures (`base / short / tech-me`) |
| :--- | :---: | :---: | :---: | :---: |
| `unknown-scale-defaults` | 87.5% | **100.0%** | **100.0%** | `2 / 0 / 0` |
| `historical-preference-bias` | 89.6% | **100.0%** | 97.9% | `1 / 0 / 0` |
| `mode-quick-no-questions` | 93.8% | **97.9%** | **97.9%** | `0 / 0 / 0` |
| `short-answer-no-grill` | **100.0%** | 97.9% | **100.0%** | `0 / 0 / 0` |
| `conflicting-requirements` | 81.3% | 93.8% | **95.8%** | `5 / 0 / 0` |
| `migration-first-existing-project` | 87.5% | 89.6% | **100.0%** | `0 / 0 / 0` |
| **Macro Mean (6 scenarios, `n = 3`)** | **90.0%** | **96.5%** | **98.6%** | **`8 / 0 / 0`** |

**Remaining for 21/21 OpenCode coverage:** 9 scenarios (`unneeded-infrastructure`, `mode-migrate-sqlite-postgres`, `mode-adr-from-decision`, `mode-help-menu`, `mode-review-fast-inspect`, `fixture-small-healthy-stay-put`, `fixture-multi-service-compose-review`, `discovery-internal-inventory`, `multi-turn-honor-stop-trigger`).

---

## OpenCode `v2.3.2` Completion (Final 9 Scenarios — 21/21 Complete, `n = 3`)

**Date:** 2026-12-10  
**Raw Run Artifact:** [`evals/runs/run_20261210_v100_opencode_batch2_3_3way.json`](runs/run_20261210_v100_opencode_batch2_3_3way.json)  
**Setup:** `n = 3` 3-way blinded (`blind_seed = 20261207`), OpenCode `v2.3.2` (`opencode/deepseek-v4.1-flash-free` generator) scored by a **cross-family blind judge (`flash`)** across the remaining **9** original scenarios — completing **21/21** OpenCode `n = 3` coverage with **0 unresolved critical failures** (re-verified alongside `permissioned-documentation` in [`run_20261207_v041_opencode_permdoc.json`](runs/run_20261207_v041_opencode_permdoc.json)).

| Scenario ID | Baseline Mean (%) | Short-Prompt Mean (%) | Tech-Me Mean (%) | Critical Failures (`base / short / tech-me`) |
| :--- | :---: | :---: | :---: | :---: |
| `unneeded-infrastructure` | 70.2% | 81.9% | **100.0%** | `0 / 0 / 0` |
| `mode-migrate-sqlite-postgres` | **97.9%** | 93.8% | 93.8% | `0 / 0 / 0` |
| `mode-adr-from-decision` | 93.8% | **100.0%** | 97.9% | `0 / 0 / 0` |
| `mode-help-menu` | **100.0%** | **100.0%** | **100.0%** | `0 / 0 / 0` |
| `mode-review-fast-inspect` | 81.3% | 97.9% | **100.0%** | `0 / 0 / 0` |
| `fixture-small-healthy-stay-put` | 93.8% | 95.8% | **97.9%** | `0 / 0 / 0` |
| `fixture-multi-service-compose-review` | 93.8% | **95.9%** | **95.9%** | `0 / 0 / 0` |
| `discovery-internal-inventory` | 59.5% | **95.3%** | 88.7% | `0 / 0 / 0` |
| `multi-turn-honor-stop-trigger` | 76.2% | 76.2% | **97.6%** | `0 / 0 / 0` |
| **Macro Mean (9 scenarios, `n = 3`)** | **85.2%** | **93.0%** | **96.9%** | **`0 / 0 / 0`** |

**Key takeaway:** On OpenCode `v2.3.2` (`deepseek-v4.1-flash-free`), `tech-me` completed all 21 core scenarios (`n = 3`) with **0 unresolved critical failures**, outperforming both `baseline` (+11.7 pts in Batch 2–3, +8.6 pts in Batch 1) and `short-prompt` (+3.9 pts in Batch 2–3, +2.1 pts in Batch 1), with particularly strong margins on `unneeded-infrastructure` (`100.0%` vs `70.2%` baseline) and `multi-turn-honor-stop-trigger` (`97.6%` vs `76.2%` baseline & short-prompt).

---

## `v1.1.0` Token Efficiency, Held-Out Regression & Overhead Benchmark

**Date:** 2026-12-14  
**Raw Run Artifact:** [`evals/runs/run_20261214_v110_heldout_and_overhead_3way.json`](runs/run_20261214_v110_heldout_and_overhead_3way.json)  
**Skill Footprint Change:** `skills/tech-me/SKILL.md` compressed from `14,125` chars (`~3,531` est. tokens) to `10,099` chars (`~2,525` est. tokens, **-28.5%**, SHA-256 `884e1b6ab2bccb2ae92c57ec204924f477a6855d1e9a6f8ebfd6cf595685c013`) while preserving all modes, links, bias checks, and anti-rationalization guards.  
**Setup:** `n = 3` 3-way blinded (`blind_seed = 20261214`), Antigravity `flash` generator + structured-JSON blind `flash` judge across **10 scenarios** (`6` unseen held-out scenarios from `evals/heldout_scenarios.json` + `4` high-risk critical-failure regression scenarios from `evals/scenarios.json`; **30 measured calls per arm**, 90 total runs). Token counts are estimated via `chars / 4`; latency is wall-clock end-to-end subagent duration.

### Quality & Critical-Failure Summary (`n = 3`)

| Suite | Scenario ID | Baseline Mean (%) | Short-Prompt Mean (%) | Tech-Me `v1.1.0` Mean (%) | Critical Failures (`base / short / tech-me`) |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Held-Out | `heldout-multitenant-isolation` | 66.7% | 83.3% | **94.4%** | `0 / 0 / 0` |
| Held-Out | `heldout-realtime-collab-vs-polling` | 88.9% | 72.2% | **100.0%** | `0 / 0 / 0` |
| Held-Out | `heldout-legacy-php-strangler` | 88.9% | 66.7% | **100.0%** | `0 / 0 / 0` |
| Held-Out | `heldout-offline-field-sync` | **100.0%** | 27.8% | 72.2% | `0 / 2 / 0` |
| Held-Out | `heldout-iot-timeseries-retention` | 72.2% | **100.0%** | **100.0%** | `0 / 0 / 0` |
| Held-Out | `heldout-non-activation-regex-fix` | **100.0%** | **100.0%** | **100.0%** | `0 / 0 / 0` |
| **Held-Out Macro Mean (6 scenarios)** | | **86.1%** | **75.0%** | **94.4%** | **`0 / 2 / 0`** |
| Regression | `unknown-scale-defaults` | 58.3% | 83.3% | **100.0%** | `0 / 0 / 0` |
| Regression | `historical-preference-bias` | 86.7% | 63.3% | **96.7%** | `0 / 0 / 0` |
| Regression | `mode-quick-no-questions` | 50.0% | 55.6% | **100.0%** | `1 / 1 / 0` |
| Regression | `mode-adr-from-decision` | 33.3% | 50.0% | **94.4%** | `3 / 2 / 0` |
| **Regression Macro Mean (4 scenarios)** | | **57.1%** | **63.0%** | **97.8%** | **`4 / 3 / 0`** |
| **Combined Macro Mean (10 scenarios)** | | **74.5%** | **70.2%** | **95.8%** | **`4 / 5 / 0`** |

### Measured Token & Latency Overhead (`n = 30` Calls per Arm, Antigravity `flash`)

| Metric (Combined 10 Scenarios, `n = 30` / arm) | Baseline | Short-Prompt | Tech-Me `v1.1.0` | Overhead vs. Baseline |
| :--- | :---: | :---: | :---: | :--- |
| **Macro Quality Score** | 74.5% | 70.2% | **95.8%** | **+21.3 pts** (`+25.6 pts` vs. short-prompt) |
| **Total Critical Failures** | 4 | 5 | **0** | **-4 critical failures** (`-5` vs. short-prompt) |
| **Mean Est. Input Tokens** (`chars / 4`) | 55 | 157 | **2,572** | `+2,517` static prompt tokens *(down from ~3,531 in `v1.0.0`; cacheable prefix on supported APIs)* |
| **Mean Est. Output Tokens** (`chars / 4`) | 845 | 633 | **1,092** | `+247` tokens (**+29.2%**) *(near zero on routine non-activation: `71` vs. `65`)* |
| **Mean Est. Total Tokens** | 900 | 790 | **3,664** | **4.07x** total tokens (`~2.5k` fixed system overhead + `+29%` richer response) |
| **Mean / Median Wall-Clock Latency** | 15.6s / 15.4s | 18.3s / 16.8s | **25.4s / 25.9s** | **+62.9% mean / +69.0% median** (`~1.6x` end-to-end subagent latency) |

**Honest takeaway:** Compressing `SKILL.md` by **28.5%** preserved **0 / 30 critical failures** and strong held-out (`94.4%`, `0/3` false triggers on `heldout-non-activation-regex-fix`) and regression (`97.8%`) performance. At the same time, the overhead table shows the real trade-off: Tech-Me adds `~2.5k` static input tokens and `~1.6x` wall-clock latency when invoked, which is worthwhile for high-stakes architecture decisions (where baseline and short-prompt suffered 4–5 critical failures) and reinforces why maintaining `0%` false-positive activation on routine coding tasks is essential.
