## Scope & Execution Rules for AI Agents

1. **Read `ROADMAP.md` first** before proposing architecture changes, new scripts, or new features.
2. **Respect `Explicit Non-Goals`:** Never create MCP servers, web UIs, new skill modes, new domain playbooks, or new evaluation frameworks unless the user explicitly overrides this rule.
3. **One phase at a time:** Only work on tasks belonging to the current active phase requested by the user. Do not pre-implement future phases.
4. **Prevent doc drift:** Whenever changing version numbers, eval results, or install commands, check `README.md`, `CHANGELOG.md`, and `ROADMAP.md` for consistency.
5. **Preserve portability & token budget:** Keep `skills/tech-me/SKILL.md` concise; do not bloat context with redundant instructions or external runtime dependencies.