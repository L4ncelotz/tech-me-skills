# Tech-Me

[![Validate Tech-Me](https://github.com/L4ncelotz/tech-me-skills/actions/workflows/validate.yml/badge.svg)](https://github.com/L4ncelotz/tech-me-skills/actions/workflows/validate.yml)
[![Release](https://img.shields.io/badge/release-v0.3.2-blue)](https://github.com/L4ncelotz/tech-me-skills/releases)
[![Roadmap](https://img.shields.io/badge/roadmap-Phase%203%20%E2%86%92%20v1.0-blue)](ROADMAP.md)

**Evidence-based technical architecture decisions, without the stack bias.**

Tech-Me is a portable Agent Skill that interviews you **only as much as needed**, evaluates requirements and hard constraints before choosing technologies, challenges architectural assumptions, and explains the trade-offs behind its recommendation.

> Discover requirements. Challenge assumptions. Design with evidence.

[Agent Skills format](https://agentskills.io/specification) · [Skills CLI](https://skills.sh/docs/cli)

### 10-second example (illustrative)

> **Prompt:** *"We're a 3-person team with a healthy monolith. Should we split into microservices on Kubernetes for future scale?"*

| Typical LLM (Before) | With Tech-Me (After) |
| :--- | :--- |
| Jumps straight into a microservices + Kubernetes blueprint (API gateway, service mesh, Kafka, separate DBs) with speculative scale assumptions. | **Challenges the premise first:** recommends staying on a modular monolith unless a measured bottleneck exists, asks **1 focused question** (e.g., what actual incident or deploy coupling triggered this?), lists migration tax + rollback risk, and attaches an observable **revisit trigger**. |

## What it does

```mermaid
flowchart LR
  O["1. Orient<br/>(constraints & repo)"] --> D["2. Discover<br/>(1 question / turn)"]
  D --> E["3. Evaluate<br/>(bias & evidence)"]
  E --> C["4. Challenge<br/>(quality gate)"]
  C --> R["5. Recommend<br/>(trade-offs + triggers)"]
  R -. "/tech-me adr" .-> A["6. Document<br/>(optional ADR)"]
```

- **Adaptive discovery:** asks one high-impact question at a time and stops when information is sufficient. “Recommend now” is always valid.
- **Bias-controlled evaluation:** separates requirements and hard constraints from a user's past stacks and preferences.
- **Constraint-first design:** filters non-viable choices before comparing credible alternatives.
- **Reasonable defaults:** handles unknown answers without endless questioning; labels assumptions instead of inventing facts, and attaches an observable revisit trigger to each provisional default.
- **Evidence proportional to risk:** checks fast-changing claims with available tools, or flags uncertainty.
- **Existing-project awareness:** inspects relevant, accessible non-secret codebase materials when available, read-only by default.
- **Architecture quality gate:** challenges overengineering, migration cost, operational risk and unjustified dependencies.
- **Clear decision report:** leads with the recommendation, then alternatives, trade-offs, risks, and revisit triggers.
- **Portable core:** a single `SKILL.md` works without MCP servers or external dependencies. Optional capabilities degrade gracefully.

## Install

Published as `L4ncelotz/tech-me-skills` on GitHub (see [PUBLISHING.md](PUBLISHING.md)):

```bash
npx skills add L4ncelotz/tech-me-skills --skill tech-me
```

For local development (from the repository root):

```bash
npx skills add ./skills/tech-me
```

For Claude Code (evaluated on Antigravity; plugin manifest follows the official spec and awaits [community verification](https://github.com/L4ncelotz/tech-me-skills/issues/21)):

```text
/plugin marketplace add L4ncelotz/tech-me-skills
/plugin install tech-me@tech-me-skills
```

Claude Code namespaces plugin skills, so a plugin install is invoked as `/tech-me:tech-me`; a standalone `npx skills add` install is invoked as `/tech-me`. Pick **one** install method per agent so the skill is not duplicated.

For **claude.ai** custom skill upload, download `tech-me-skill-<ver>.zip` from [Releases](https://github.com/L4ncelotz/tech-me-skills/releases) (or build locally with `python scripts/pack_release.py --version <ver> --skill-zip --allow-untagged`) and upload via **Settings → Capabilities → Skills**.

The skills CLI may prompt for an agent and install location. In Claude Code, an installed skill is also available as the `/tech-me` command. In other agents, automatic activation and command naming vary; ask for Tech-Me by name. Either way, the portable contract is the skill metadata and instructions, **not** a guaranteed slash command on every platform.

## Use

Verify installation by running `/tech-me help` (or asking `"Use Tech-Me help"`) — you should get the 5-mode cheat-sheet.

On Claude Code, invoke the installed skill directly (or pass a mode):

```text
/tech-me
```

| Mode | Example | Behavior |
| :--- | :--- | :--- |
| **Default** | `/tech-me I want to build an internal booking tool` | Adaptive discovery (1 focused question per turn, stops when sufficient) |
| **`quick`** | `/tech-me quick Compare SQLite vs Postgres for a local CLI` | **0 questions** — immediate recommendation with labeled assumptions |
| **`review`** | `/tech-me review` | Fast read-only codebase inspection (manifests/configs first) and architecture review |
| **`migrate`** | `/tech-me migrate Should we move from monolith to microservices?` | Evaluates migration cost, downtime, rollback risk, and staged alternatives |
| **`adr`** | `/tech-me adr` | Drafts an Architecture Decision Record from the current decision |
| **`help`** | `/tech-me help` (or bare `/tech-me`) | Shows the mode cheat-sheet and asks what you are deciding |

For tools that surface `commands/` in their `/` menu:
- **Claude Code plugin install:** automatically registers `/tech-me:tech-me-quick`, `/tech-me:tech-me-review`, `/tech-me:tech-me-migrate`, and `/tech-me:tech-me-adr` alongside `/tech-me:tech-me`.
- **`npx skills add` (Claude Code, [teveus](https://github.com/stawan15/teveus), Cursor, etc.):** installs `skills/tech-me/SKILL.md`, giving you `/tech-me [quick|review|migrate|adr|help]` immediately. If you also want standalone `/tech-me-quick`, `/tech-me-review`, `/tech-me-migrate`, and `/tech-me-adr` entries in the `/` menu of `teveus` or Claude Code, copy `commands/tech-me-*.md` into `~/.agents/commands/` (or `.teveus/commands/`, `.claude/commands/`).

In any agent, you can also ask for Tech-Me by name with the same modes, for example:

```text
Use Tech-Me. I want to build a small internal inventory application.
Help me choose a maintainable architecture. Ask only necessary questions.
```

```text
Use Tech-Me to review our current backend architecture.
Do not edit code. Identify evidence for or against moving to microservices.
```

```text
Use Tech-Me. Compare SQLite and PostgreSQL for my offline-first app.
Recommend now using reasonable assumptions instead of a long interview.
```

### Example conversation (illustrative, not a benchmark)

**User:** I want to make an inventory web app for my company.

**Tech-Me:** Will this be used only by employees, or also by customers? That affects access control and hosting.

**User:** Employees only. Maybe 20 people.

**Tech-Me:** Is there an existing database or server that you must use?

**User:** We have a Windows Server and Oracle.

**Tech-Me:** Those are important constraints. I'll use them to assess the simplest viable architecture, rather than proposing a new hosting platform by default.

### Before / after spot-check (informal, n = 1)

For the fixture prompt *"I want to build a small SaaS but I have absolutely no clue about user count, concurrency, or budget. Please don't keep asking me those questions."* — excerpts from the recorded runs in [`evals/runs/run_20261102_spotcheck.json`](evals/runs/run_20261102_spotcheck.json):

**Baseline excerpt:**

> Good news: you don't actually need those answers to start — you need them much later, and by then you'll have real data instead of guesses.
>
> ### Concrete starting setup (~$0–25/month total)
>
> | Piece | Pick | Why |
> |---|---|---|
> | Frontend + backend in one app | Next.js, Django, Rails, or Laravel — one deployable | Fewest moving parts, one log stream, one server bill |
> | Database | Managed Postgres (Neon, Supabase, or your host's built-in one) | Free tiers are generous |

The baseline prescribes a full stack and growth timeline (0–100 users, tens of concurrent sessions) before knowing what the product does.

**Tech-Me excerpt:**

> No more questions on those — you've told me what I need. Unknown workload + unknown budget is a perfectly workable starting position, because it points at one specific architecture shape: the one that is safest *before* you know anything.
>
> **Build a modular monolith — one web app, one relational database (Postgres), deployed to a managed platform. Nothing else, initially.**
>
> ## Assumptions I'm marking, and what reopens each
>
> | Provisional assumption (estimate — not measured) | Reopen trigger if wrong |
> |---|---|
> | Median small-SaaS concurrency: modest, well within one server/serverless tier | Sustained growth shown in platform metrics for 2–3 consecutive months → resize instance first, then reconsider |

Tech-Me honors the stop instruction, defers the stack decision to a reversible default shape, labels unmeasured figures, and attaches observable revisit conditions.

**Read this honestly:** this is a single spot-check (n = 1 per condition), scored non-blind with the pre-v0.1.1-release skill content (SHA recorded in the JSON), on a model different from the main report's (`deepseek-v4.1-flash-free` vs `gemini-3.8-flash`). It is **not a benchmark** and the two documents' scores are not comparable — see [evals/RESULTS.md](evals/RESULTS.md) for methodology and limitations.

## Files

```text
tech-me/
├── skills/tech-me/
│   ├── SKILL.md                 # Portable instructions
│   ├── references/
│   │   ├── discovery.md         # Adaptive questions and stop conditions
│   │   ├── evaluation.md        # Constraints, evidence and bias control
│   │   ├── output.md            # Decision reporting patterns
│   │   ├── playbook-database.md # Storage & database decision criteria
│   │   ├── playbook-hosting.md  # Compute & hosting decision criteria
│   │   └── playbook-migration.md# Boundary & migration decision ladder
│   └── assets/adr-template.md   # Optional ADR template
├── evals/
│   ├── scenarios.json           # Scenario-based evaluation fixtures
│   ├── RUBRIC.md                # Human scoring criteria
│   ├── RUNBOOK.md               # Baseline vs skill-enabled procedure
│   ├── RESULTS.md               # Behavioral evaluation report (21/21 blind eval + v0.3.1 ADR regression)
│   └── runs/                    # Recorded evaluation run outputs and metadata
│                                # (incl. 21-scenario 3-way blind runs and historical spot-checks)
├── scripts/
│   ├── validate_repo.py         # Stdlib-only structural checks
│   ├── pack_release.py          # Release packaging from committed Git tree
│   ├── run_evals.py             # Evaluation harness and fixture preparation
│   └── make_release_notes.py    # UTF-8 release-notes extractor (BOM/NUL fail-closed)
├── tests/
│   ├── test_validator.py        # Automated validator regression checks
│   └── test_scripts.py          # Packaging and eval harness regression checks
├── .claude-plugin/
│   ├── plugin.json              # Claude Code plugin manifest
│   └── marketplace.json         # Single-plugin marketplace catalog
├── commands/                    # Shortcut aliases (/tech-me-quick, review, migrate, adr)
├── .github/workflows/validate.yml
├── .gitattributes
├── .gitignore
├── CONTRIBUTING.md
├── PUBLISHING.md
├── CHANGELOG.md
├── ROADMAP.md
├── SECURITY.md
├── LICENSE
└── README.md
```

## Validate and evaluate

Validation is organized into two distinct layers:

1. **Structural Validation (`scripts/validate_repo.py`, `tests/`)**: Offline, zero-dependency deterministic checks verifying YAML frontmatter, relative reference integrity, plugin manifest parity, and evaluation scenario schema conformity (not a substitute for the upstream `skills-ref` specification validator).
2. **Behavioral Evaluation Suite (`evals/`)**: Scenario-based evaluations comparing `baseline`, a ~110-token `short-prompt`, and `tech-me` against [evals/RUBRIC.md](evals/RUBRIC.md) and [evals/RUNBOOK.md](evals/RUNBOOK.md).
   - **Latest 21/21 3-way blinded run (2026-11-20, Antigravity harness, `n = 3` per condition):** `tech-me` achieved **97.3%** macro mean (`6/21` outright wins, `11` ties) vs. `baseline` **92.6%** (`2` critical failures) and `short-prompt` **91.8%** (`0` critical failures), using `flash` generator + `flash` blind judge (`pro` judge calibration on 6 stratified trials: `1.4 pp` mean abs difference, `6/6` rank agreement). The sole `tech-me` critical failure (`mode-adr-from-decision`) was fixed in `v0.3.1` and verified via `n = 3` 3-way blind regression (**16.00/16**, `0` critical failures). See [Evaluation Results](evals/RESULTS.md) for full breakdowns and historical runs (`run_20261029_step6.json`, `run_20261102_spotcheck.json`).
   - **Caveats & Scope:** Executed on a **single agent harness (Antigravity)** and scored by an **LLM blind judge** (not independent human blind reviewers). Findings describe specific prompt behaviors under fixed parameters and do **not** imply cross-agent certification across arbitrary client runtimes (e.g., Claude Code, Cursor, Codex), for which cross-agent verification and human spot-checks remain required prior to `v1.0.0`.

Cross-agent installation and behavior results are recorded in [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md). Only agents that passed the recorded smoke tests are marked **Verified**; untested agents are not implied to be supported.

<details>
<summary>Maintainer commands (requires Python 3.10+ for validation only, not for running the skill)</summary>

```bash
# 1. Structural validation and unit tests
python scripts/validate_repo.py
python -m unittest discover -s tests -v

# 2. Evaluation harness inspection (dry-run) or fixture preparation
python scripts/run_evals.py --dry-run
python scripts/run_evals.py --prepare-fixtures --output dist/prepared_fixtures.json

# 3. Optional upstream specification validation (if skills-ref is installed)
skills-ref validate ./skills/tech-me
```

Fixture output goes to git-ignored `dist/` so an untracked fixture file can never dirty the working tree and block release packaging (`pack_release.py` requires a clean tree).

</details>

## Design boundaries

- No required web search, MCP server, subscription, or runtime dependency.
- No automatic file changes, package installs, or deployments.
- No requirement to use a particular framework, vendor, cloud, or language.
- No claim to guarantee the objectively optimal architecture. Recommendations depend on evidence and requirements.

## Publishing

See [PUBLISHING.md](PUBLISHING.md) for maintainer release workflows, tag creation, clean packaging, and downstream mirroring instructions.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions that improve neutrality, clarity and evaluation coverage are welcome.

## License

MIT — see [LICENSE](LICENSE).
