# Coding Interview Flash Cards

An interactive flash card app for practicing coding interview questions with core methodologies and complexity analysis.

## Features

- 112 randomized coding interview questions
- Core methodology for each problem
- Time and space complexity analysis
- Interactive flip cards
- Keyboard navigation (arrows, spacebar)
- Progress tracking

## Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Run the app:**
```bash
npm run serve
```
Then open http://localhost:8000 in your browser.

## Testing with Playwright

This project includes Playwright tests for automated browser testing.

### Run tests:
```bash
npm test
```

### Run tests with UI:
```bash
npm test:ui
```

### Run tests in headed mode (see browser):
```bash
npm test:headed
```

### View test report:
```bash
npm test:report
```

## MCP Playwright Integration

This project is configured to work with MCP (Model Context Protocol) Playwright server. The configuration is located in `~/.config/claude/claude_desktop_config.json`.

To use MCP Playwright with Claude:
1. The MCP server is already configured
2. Restart Claude Desktop to load the new configuration
3. The Playwright server will be available for browser automation tasks

## Navigation

- **Click card or Space**: Flip card to see methodology
- **Arrow keys**: Navigate between questions
- **Buttons**: Previous/Next navigation
- **Dots**: Jump to specific question

## Project Structure

```
coding_flash_cards/
├── index.html           # Main HTML structure
├── styles.css          # Styling
├── script.js           # Card functionality
├── questions-data.js   # All 112 questions with methodologies
├── tests/              # Playwright tests
│   └── flashcards.spec.js
├── playwright.config.js # Playwright configuration
└── package.json        # Project dependencies
```