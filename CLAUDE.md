# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Programming Keywords Master is a vanilla JavaScript web application for learning programming keywords across 7 languages (Python, JavaScript, TypeScript, Go, PHP, CSS, HTML). It features three learning modes: Learn Mode (browsing), Quiz Mode (testing), and Flashcard Mode (memorization).

## Technology Stack

- **Frontend**: Pure HTML5, CSS3, and vanilla JavaScript (no frameworks or build tools)
- **Styling**: Modern CSS with glassmorphism effects, CSS Grid, Flexbox, and responsive design
- **Deployment**: Static files that can be served from any web server

## Development Commands

Since this is a vanilla web application, there are no build commands. Simply:

- **Run locally**: Open `index.html` in a web browser or serve via any static file server
- **No compilation needed**: All code runs directly in the browser
- **No package manager**: No npm, yarn, or other dependency management required

## Architecture

### File Structure
```
/
├── index.html          # Main application (complete UI structure)
├── styles.css          # Complete styling with responsive design
├── keywords-data.js    # Missing: Should contain keyword definitions for all 7 languages
└── app.js             # Missing: Main application logic and interactivity
```

### Missing Implementation
The project has a complete UI/UX foundation but lacks:

1. **keywords-data.js**: Should export keyword data structure like:
   ```javascript
   const keywordsData = {
     python: [
       {
         keyword: "def",
         description: "Defines a function",
         example: "def my_function():\n    return 'Hello'",
         category: "Functions"
       }
       // ... more keywords
     ]
     // ... other languages
   };
   ```

2. **app.js**: Should implement:
   - Language switching functionality (`data-lang` attributes)
   - Mode switching (Learn/Quiz/Flashcard modes)
   - Search functionality for keywords
   - Quiz logic with progress tracking
   - Flashcard flipping and navigation
   - Modal system for keyword details
   - Event listeners for all interactive elements

### Key DOM Elements & Data Attributes

- **Language buttons**: `.lang-btn[data-lang]` (python, javascript, typescript, golang, php, css, html)
- **Mode buttons**: `.mode-btn[data-mode]` (learn, quiz, flashcard)
- **Content sections**: `#learn-mode`, `#quiz-mode`, `#flashcard-mode`
- **Dynamic content**: `#keywords-container`, `#quiz-options`, keyword counts, progress bars

### CSS Architecture

- **Modern design patterns**: Glassmorphism with `backdrop-filter`, gradient backgrounds
- **Layout systems**: CSS Grid for keyword cards, Flexbox for navigation
- **Responsive breakpoints**: 768px (tablet), 480px (mobile)
- **Animation patterns**: Hover transforms, 3D flashcard flips, smooth transitions
- **Component classes**: `.keyword-card`, `.quiz-option`, `.flashcard`, `.modal`

### Expected User Flow

1. **Learn Mode**: Browse keywords in grid, search, click for modal details
2. **Quiz Mode**: Start quiz, answer multiple choice, track progress, get feedback
3. **Flashcard Mode**: Navigate cards, flip for answers, mark known/review

## Development Notes

- **Vanilla JavaScript**: No transpilation or bundling required
- **Static hosting**: Works with any static file server (GitHub Pages, Netlify, etc.)
- **Cross-browser compatibility**: Uses modern CSS with graceful degradation
- **Performance**: Minimal external dependencies (only Google Fonts)
- **Accessibility**: Semantic HTML structure, keyboard navigation support via CSS