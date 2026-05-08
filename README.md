# Playwright Testing Project

A modern web testing framework built with Playwright and JavaScript.

## Features

- Cross-browser testing (Chromium, Firefox, WebKit)
- JavaScript support
- Parallel test execution
- HTML reporting
- Debug mode support
- Trace recording on failures

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Running Tests

Run all tests:
```bash
npm test
```

Run tests in headed mode (visible browser):
```bash
npm run test:headed
```

Run tests in debug mode:
```bash
npm run test:debug
```

Run tests with UI mode:
```bash
npm run test:ui
```

Generate test code using Codegen:
```bash
npm run codegen
```

## Project Structure

```
├── tests/
│   └── example.spec.js       # Sample test file
├── playwright.config.js      # Playwright configuration
├── package.json             # Project dependencies
└── README.md               # This file
```

## Configuration

Edit `playwright.config.js` to:
- Change test directory
- Modify browser configurations
- Set up a web server
- Configure reporters
- Adjust retry settings

## Viewing Test Reports

After running tests, view the HTML report:
```bash
npx playwright show-report
```

## Documentation

For more information, visit [Playwright Documentation](https://playwright.dev)
