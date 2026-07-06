---
type: Architecture
title: Architecture
description: Runtime shape and key files for Keyword Tutor.
tags: [architecture, static-site, javascript]
timestamp: 2026-07-06T00:00:00Z
---

# Architecture

## Runtime

- Static HTML app served directly from the repository files.
- No bundler, transpiler, package manager, server, or dependency install step.
- Browser loads `index.html`, `styles.css`, `keywords-data.js`, and `app.js`.

## Key Files

- `index.html` defines the language selector, learning modes, stats, quiz, flashcards, and modal containers.
- `styles.css` contains responsive layout and visual styling.
- `keywords-data.js` provides keyword data consumed by the app.
- `app.js` implements language switching, filtering, quiz, flashcard, modal, and rendering behavior.
- `CLAUDE.md` contains additional implementation guidance from prior project notes.

## Data Flow

1. `KeywordApp` initializes in the browser.
2. Keyword data for the selected language is read from `keywordsData`.
3. UI controls update app state and re-render the active mode.
