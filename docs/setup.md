---
type: Setup
title: Setup
description: Local run and validation instructions for Keyword Tutor.
tags: [setup, validation, static-site]
timestamp: 2026-07-06T00:00:00Z
---

# Setup

## Requirements

- A modern web browser.
- Optional: Node.js for JavaScript syntax checks with `node --check`.
- Optional: any static file server for local preview.

## Run Locally

Open `index.html` directly in a browser, or serve the directory with a static file server.

## Validation

- No dependency installation is required.
- Lightweight checks available without dependencies:

```bash
node --check app.js
node --check keywords-data.js
git diff --check
```

Manual validation should confirm that each learning mode renders and language switching uses the expected keyword data.
