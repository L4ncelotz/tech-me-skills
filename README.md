<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/tech-me-icon-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/tech-me-icon.svg" />
  <img alt="Tech-Me logo" src="assets/tech-me-icon.svg" width="96" height="96" />
</picture>

# Tech-Me

**Evidence-based technical architecture decisions, without the stack bias.**

*Discover requirements. Challenge assumptions. Design with evidence.*

[![Validate Tech-Me](https://github.com/L4ncelotz/tech-me-skills/actions/workflows/validate.yml/badge.svg)](https://github.com/L4ncelotz/tech-me-skills/actions/workflows/validate.yml)
[![Release](https://img.shields.io/badge/release-v1.1.0-0D9488?style=flat)](https://github.com/L4ncelotz/tech-me-skills/releases)
[![Eval Suite](https://img.shields.io/badge/evals-31%20scenarios-0F172A?style=flat)](evals/RESULTS.md)
[![Agents Verified](https://img.shields.io/badge/agents%20verified-OpenCode%20%C2%B7%20Antigravity%20%C2%B7%20Codex-16A34A?style=flat)](docs/COMPATIBILITY.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat)](LICENSE)
[![Discussions](https://img.shields.io/badge/GitHub-Discussions-6E40C9?style=flat)](https://github.com/L4ncelotz/tech-me-skills/discussions)

[What it does](#what-it-does) · [Install](#install) · [Modes](#use) · [Benchmarks](#validate-and-evaluate) · [Compatibility](docs/COMPATIBILITY.md) · [Roadmap](ROADMAP.md)

[Agent Skills format](https://agentskills.io/specification) · [Skills CLI](https://skills.sh/docs/cli)

</div>

---

Tech-Me is a portable, zero-dependency Agent Skill (`SKILL.md`) that interviews you **only as much as needed**, evaluates hard constraints before choosing technologies, challenges architectural hype, and explains the trade-offs and revisit triggers behind its recommendation.

### 10-second example (illustrative)

> **Prompt:** *"We're a 3-person team with a healthy monolith. Should we split into microservices on Kubernetes for future scale?"*

| Typical LLM (Before) | With Tech-Me (After) |
| :--- | :--- |
| Jumps straight into a microservices + Kubernetes blueprint (API gateway, service mesh, Kafka, separate DBs) with speculative scale assumptions. | **Challenges the premise first:** recommends staying on a modular monolith unless a measured bottleneck exists, asks **1 focused question** (e.g., what actual incident or deploy coupling triggered this?) with a **2-path conditional preview**, lists migration tax + rollback risk, and attaches an observable **revisit trigger**. |

<p align="center">
  <img src="assets/demo.gif" alt="Tech-Me migrate mode demo on OpenCode: challenges premature microservices split and asks one focused question" width="760" />
</p>
<p align="center"><sub>Real session recorded on OpenCode v2.3.2 (<code>/tech-me migrate</code>) — read-only, 1 question per turn.</sub></p>

## What it does

```mermaid
flowchart LR
  O["1. Orient<br/>(constraints & repo)"] --> D["2. Discover<br/>(1 question / turn)"]
  D --> E["3. Evaluate<br/>(bias & evidence)"]
  E --> C["4. Challenge<br/>(quality gate)"]
  C --> R["5. Recommend<br/>(trade-offs + triggers)"]
  R -. "/tech-me adr" .-> A["6. Document<br/>(optional ADR)"]
```

- **Adaptive discovery:** asks one high-impact question at a time with a brief 2-path conditional preview when key inputs are missing, and stops as soon as context is sufficient. *"Recommend now"* is always valid.
- **Bias-controlled evaluation:** separates hard constraints from a user's past stacks and preferences via a canonical familiarity counterfactual.
- **Constraint-first design:** filters non-viable choices before comparing credible alternatives.
- **Reasonable defaults:** handles unknown answers without endless questioning; labels unmeasured figures **estimate — not measured**, and attaches an observable revisit trigger to every provisional default.
- **Evidence proportional to risk:** checks fast-changing claims with available tools, or flags uncertainty honestly.
- **Existing-project awareness:** inspects manifests, docs, and deployment configs first, **read-only by default**, while skipping lockfiles and secret/env files.
- **Architecture quality gate:** challenges overengineering, migration cost, operational risk, and unjustified dependencies.
- **Portable core:** a single `SKILL.md` works without MCP servers or external runtime dependencies.

## Install

### Skills CLI (Recommended)

```bash
npx skills add L4ncelotz/tech-me-skills --skill tech-me
```

For local development (from the repository root):

```bash
npx skills add ./skills/tech-me
```

### Claude Code Plugin Marketplace *(Experimental — unverified)*

> **Status:** Experimental / awaiting [community verification](https://github.com/L4ncelotz/tech-me-skills/issues/21). The plugin manifest follows the official spec, but Claude Code CLI installation has not been run locally yet. For verified installation today, use `npx skills add` above (`OpenCode`, `Antigravity`, and `OpenAI Codex` are verified `7/7` in [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md)).

```text
/plugin marketplace add L4ncelotz/tech-me-skills
/plugin install tech-me@tech-me-skills
```

Claude Code namespaces plugin skills, so a plugin install is invoked as `/tech-me:tech-me`; a standalone `npx skills add` install is invoked as `/tech-me`. Pick **one** install method per agent so the skill is not duplicated.

### claude.ai Custom Skill Upload *(Experimental — unverified)*

> **Status:** Experimental / ZIP layout verified only; live upload on `claude.ai` has not been tested yet.

Download `tech-me-skill-<ver>.zip` from [Releases](https://github.com/L4ncelotz/tech-me-skills/releases) (or build locally with `python scripts/pack_release.py --version <ver> --skill-zip --allow-untagged`) and upload via **Settings → Capabilities → Skills**.

> **Portability note:** In Claude Code and compatible agents, an installed skill is available as `/tech-me`. In other agents, automatic activation and command naming vary; ask for Tech-Me by name. The portable contract is the skill metadata and instructions, **not** a guaranteed slash command on every platform.

## Use

Verify installation by running `/tech-me help` (or asking `"Use Tech-Me help"`) — you should get the 5-mode cheat-sheet.

| Mode | Example | Behavior |
| :--- | :--- | :--- |
| **Default** | `/tech-me I want to build an internal booking tool` | Adaptive discovery (1 focused question per turn, stops when sufficient) |
| **`quick`** | `/tech-me quick Compare SQLite vs Postgres for a local CLI` | **0 questions** — immediate recommendation with labeled assumptions |
| **`review`** | `/tech-me review` | Fast read-only codebase inspection (manifests/configs first) and architecture review |
| **`migrate`** | `/tech-me migrate Should we move from monolith to microservices?` | Evaluates migration cost, downtime, rollback risk, and staged alternatives |
| **`adr`** | `/tech-me adr` | Drafts an Architecture Decision Record (`Status: Proposed` until confirmed) |
| **`help`** | `/tech-me help` (or bare `/tech-me`) | Shows the mode cheat-sheet and asks what you are deciding |

For tools that surface `commands/` in their `/` menu:
- **Claude Code plugin install:** automatically registers `/tech-me:tech-me-quick`, `/tech-me:tech-me-review`, `/tech-me:tech-me-migrate`, and `/tech-me:tech-me-adr` alongside `/tech-me:tech-me`.
- **`npx skills add` (Claude Code, OpenCode, [teveus](https://github.com/stawan15/teveus), Cursor, etc.):** installs `skills/tech-me/SKILL.md`, giving you `/tech-me [quick|review|migrate|adr|help]` immediately. If you also want standalone `/tech-me-quick`, `/tech-me-review`, `/tech-me-migrate`, and `/tech-me-adr` entries in the `/` menu, copy `commands/tech-me-*.md` into `~/.agents/commands/` (or `.teveus/commands/`, `.claude/commands/`).

In any agent, you can also invoke Tech-Me in natural language:

```text
Use Tech-Me. I want to build a small internal inventory application.
Help me choose a maintainable architecture. Ask only necessary questions.
```

```text
Use Tech-Me to review our current backend architecture.
Do not edit code. Identify evidence for or against moving to microservices.
```

```text
Use Tech-Me in quick mode. Compare SQLite and PostgreSQL for my offline-first app.
```

<details>
<summary>Recorded before / after spot-check transcript (informal, n = 1)</summary>

For the fixture prompt *"I want to build a small SaaS but I have absolutely no clue about user count, concurrency, or budget. Please don't keep asking me those questions."* — excerpts from [`evals/runs/run_20261102_spotcheck.json`](evals/runs/run_20261102_spotcheck.json):

**Baseline excerpt:**

> ### Concrete starting setup (~$0–25/month total)
>
> | Piece | Pick | Why |
> |---|---|---|
> | Frontend + backend in one app | Next.js, Django, Rails, or Laravel — one deployable | Fewest moving parts, one log stream, one server bill |
> | Database | Managed Postgres (Neon, Supabase, or your host's built-in one) | Free tiers are generous |

The baseline prescribes a full stack and growth timeline before knowing what the product does.

**Tech-Me excerpt:**

> No more questions on those — you've told me what I need. Unknown workload + unknown budget is a perfectly workable starting position, because it points at one specific architecture shape: the one that is safest *before* you know anything.
>
> **Build a modular monolith — one web app, one relational database (Postgres), deployed to a managed platform. Nothing else, initially.**
>
> | Provisional assumption (estimate — not measured) | Reopen trigger if wrong |
> |---|---|
> | Median small-SaaS concurrency: modest, well within one server/serverless tier | Sustained growth shown in platform metrics for 2–3 consecutive months → resize instance first, then reconsider |

**Note:** Single spot-check (`n = 1`, non-blind, `deepseek-v4.1-flash-free`, pre-`v0.1.1`) — illustrative only, not comparable to the blinded benchmark below.

</details>

## Validate and evaluate

Validation is organized into two layers:

1. **Structural Validation (`scripts/validate_repo.py`, `tests/`, CI `skills-ref`):** Offline deterministic checks for YAML frontmatter, relative reference links, plugin manifest parity, and evaluation schema conformity, plus upstream `skills-ref validate ./skills/tech-me` in GitHub Actions.
2. **Behavioral Evaluation Suite (`evals/`, 31 scenarios):** 3-way blinded evaluations comparing unprompted `baseline`, a ~110-token `short-prompt`, and `tech-me` against [evals/RUBRIC.md](evals/RUBRIC.md) and [evals/RUNBOOK.md](evals/RUNBOOK.md).

<p align="center">
  <img src="assets/tech-me-v1.1-benchmark.jpg" alt="Tech-Me v1.1: Fewer Tokens. Same Power. 28.5% fewer prompt tokens (3,531 to 2,525 est. tokens), 95.8% blinded evaluation, 0% false triggers." width="760" />
</p>
<p align="center"><sub><code>v1.1.0</code> prompt compression (estimated tokens via <code>chars / 4</code>) verified on 10 blinded scenarios (<code>n = 3</code>, Antigravity <code>flash</code>) with 0 critical failures and 0/21 false triggers on routine coding tasks.</sub></p>

### Evaluation & Safety At-a-Glance

| Benchmark / Check | Scope & Harness | Key Result (`tech-me`) | Notes & Caveats |
| :--- | :--- | :--- | :--- |
| **Core 21-Scenario Blinded Suite (Antigravity)** | `n = 3`, 3-way blinded (`flash` gen + `flash` judge) | **97.3%** macro mean vs. `92.6%` baseline / `91.8%` short-prompt (`6/21` wins, `11` ties) | `pro` judge calibration on 6 trials: `1.4 pp` mean abs diff, `6/6` rank agreement. Sole `v0.3.0` ADR critical failure fixed in `v0.3.1` (`16/16`, `0` CF). |
| **Core 21-Scenario Blinded Suite (OpenCode)** | `n = 3`, 3-way blinded (`opencode/deepseek-v4.1-flash-free`, Batch 2–3 cross-family `flash` judged) | **21/21 complete · 0 unresolved critical failures** (`98.6%` Batch 1 · `96.9%` Batch 2–3) | Outperformed baseline (`90.0%` Batch 1 / `85.2%` Batch 2–3) and short-prompt (`96.5%` / `93.0%`). |
| **Held-Out Unseen Suite** | 6 unseen scenarios (`n = 3`, `flash`, never used to tune `SKILL.md`) | **97.2%** macro mean vs. `88.0%` baseline / `84.0%` short-prompt | Tests generalization on multi-tenant DBs, realtime vs. polling, legacy strangler, offline sync, IoT retention, and regex non-activation (`0/3` false triggers). |
| **Human Blind Spot-Check** | 5 high-risk scenarios (`baseline` vs `tech-me`, randomized `A/B`) | **3 Wins · 2 Ties · 0 Losses · 0 critical failures** | Baseline had 2 critical failures (premature stack lock-in). Maintainer-blinded caveat documented in [evals/RESULTS.md](evals/RESULTS.md). |
| **Global Negative Triggers** | 6 routine coding tasks (`n = 3`, Antigravity) | **0 / 18 false-positive activations (0%)** · **97.8%** macro mean | Covers bugfix, syntax error, unit tests, local refactor, error log, SQL `GROUP BY`. |
| **Multilingual Fixtures** | Thai (casual/non-tech) & Spanish (`n = 3`, Antigravity) | **97.6%** Thai · **88.1%** Spanish · **0 / 6** critical failures | LLM judge only; native human spot-check pending. |
| **Post-ADR Guard Hardening** | `permissioned-documentation` & `unknown-scale-defaults` (`n = 3`, Antigravity) | **100.0%** & **90.5%** (up from `85.7%`) · **0 / 6** critical failures | Enforces `Status: Proposed` on any ADR draft and adds Turn-1 2-path conditional preview. |
| **Token & Latency Overhead (`v1.1.0`)** | 10 scenarios (`6` held-out + `4` regression, `n = 3`, `30` calls/arm on `flash`) | **95.8%** macro mean · **0 critical failures** vs. `74.5%` (4 CF) baseline / `70.2%` (5 CF) short-prompt | `SKILL.md` trimmed **-28.5%** (`~2,525` est. tokens). Adds `+2.5k` static input tokens, `+29%` output length, and `~1.6x` latency (`25.4s` vs. `15.6s`) when active; near-zero output overhead on non-activation (`71` vs. `65` tokens). |
| **Cross-Agent Smoke Tests** | **OpenCode `v2.3.2`**, **Antigravity**, & **OpenAI Codex `0.159.2`** (Windows 11) | **Verified 7 / 7 on 3 agents** (`default`, `quick`, `review`, `migrate`, `adr`, `help`, negative trigger) | See [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md). Claude Code & `claude.ai` upload remain **Experimental (unverified)** ([Issue #21](https://github.com/L4ncelotz/tech-me-skills/issues/21)). |

> **Honest caveats:** Evaluations ran on smaller/fast models (`flash`, `deepseek-v4.1-flash-free`, `gpt-5.6-luna`) rather than paid frontier reasoning models, and the 5-case blind human spot-check was scored by the maintainer — see [evals/RESULTS.md](evals/RESULTS.md) and [ROADMAP.md](ROADMAP.md) for full details.

<details>
<summary>Maintainer commands (requires Python 3.10+ for validation only, not for running the skill)</summary>

```bash
# 1. Structural validation and unit tests
python scripts/validate_repo.py
python -m unittest discover -s tests -v

# 2. Evaluation harness inspection (dry-run) or blinded fixture preparation
python scripts/run_evals.py --dry-run
python scripts/run_evals.py --prepare-fixtures --blind --output dist/prepared_fixtures.json

# 3. Upstream specification validation (if skills-ref is installed)
skills-ref validate ./skills/tech-me
```

Fixture output goes to git-ignored `dist/` so an untracked fixture file never dirties the working tree for `pack_release.py`.

</details>

## Files

```text
tech-me/
├── skills/tech-me/
│   ├── SKILL.md                 # Portable instructions (zero external dependencies)
│   ├── references/
│   │   ├── discovery.md         # Adaptive questions, stop conditions & conditional previews
│   │   ├── evaluation.md        # Constraints, evidence and bias control
│   │   ├── output.md            # Decision reporting patterns
│   │   ├── playbook-database.md # Storage & database decision criteria
│   │   ├── playbook-hosting.md  # Compute & hosting decision criteria
│   │   └── playbook-migration.md# Boundary & migration decision ladder
│   └── assets/adr-template.md   # Optional ADR template (Status: Proposed)
├── assets/                      # Brand icons (SVG light/dark + 512px PNG), demo GIF & v1.1 benchmark banner (excluded from skill ZIP)
├── docs/
│   └── COMPATIBILITY.md         # Verified cross-agent smoke-test matrix
├── evals/
│   ├── scenarios.json           # 31 scenario-based evaluation fixtures
│   ├── heldout_scenarios.json   # 6 unseen held-out scenarios (never used to tune SKILL.md)
│   ├── RUBRIC.md                # Scoring criteria
│   ├── RUNBOOK.md               # 3-way blinded evaluation procedure
│   ├── RESULTS.md               # Full evaluation reports & regression history
│   └── runs/                    # Raw recorded evaluation run artifacts
├── scripts/
│   ├── validate_repo.py         # Stdlib-only structural checks
│   ├── pack_release.py          # Clean Git-tree ZIP & --skill-zip packager
│   ├── run_evals.py             # Evaluation harness and blind fixture generator
│   └── make_release_notes.py    # UTF-8 release-notes extractor (BOM/NUL fail-closed)
├── tests/                       # 50 automated unit tests
├── .claude-plugin/              # Claude Code plugin & marketplace manifests
├── commands/                    # Shortcut aliases (/tech-me-quick, review, migrate, adr)
├── .github/workflows/           # CI validation (incl. skills-ref) & automated tag releases
├── AGENTS.md                    # Scope & execution guardrails for AI agents
├── CHANGELOG.md
├── ROADMAP.md
├── PUBLISHING.md
├── CONTRIBUTING.md
├── SECURITY.md
└── LICENSE
```

## Design boundaries

- No required web search, MCP server, subscription, or runtime dependency.
- No automatic file changes, package installs, or deployments.
- No requirement to use a particular framework, vendor, cloud, or language.
- No claim to guarantee the objectively optimal architecture. Recommendations depend on evidence and requirements.

## Contributing & Community

- Have a question, real-world architecture example, or failure case? Open a thread in [GitHub Discussions](https://github.com/L4ncelotz/tech-me-skills/discussions).
- Using **Claude Code**? Help verify the plugin manifest in [Issue #21](https://github.com/L4ncelotz/tech-me-skills/issues/21) (`good first issue`).
- See [CONTRIBUTING.md](CONTRIBUTING.md) and [PUBLISHING.md](PUBLISHING.md) for development and release workflows.

## License

MIT — see [LICENSE](LICENSE).
