# AGENTS.md

Vanilla HTML/CSS/JavaScript learning app for programming keywords. There is no package manager, build step, framework, or server-side runtime in this repository.

<!-- PROJECT-DOCS:START -->
## Project Docs

- Start with `docs/index.md` for the OKF documentation map.
- Keep docs concise and update `docs/status.md` plus `docs/log.md` when project state changes.
- Add implementation gotchas to `docs/notes.md`.
<!-- PROJECT-DOCS:END -->

## Commands

```bash
node --check app.js
node --check keywords-data.js
git diff --check
```

## Guardrails

- Keep the app framework-free unless the project explicitly adopts a build tool.
- Preserve direct browser loading from `index.html` where possible.
- Do not add generated dependency folders or vendored assets.
