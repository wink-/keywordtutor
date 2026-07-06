---
type: Notes
title: Notes
description: Gotchas and working notes for Keyword Tutor.
tags: [notes, gotchas]
timestamp: 2026-07-06T00:00:00Z
---

# Notes

- Keep the app framework-free unless there is an explicit migration decision.
- `app.js` expects a global `keywordsData` object from `keywords-data.js`.
- Changes should remain compatible with direct browser loading from local files where possible.
