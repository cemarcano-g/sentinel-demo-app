# SENTINEL Demo App

A tiny Node.js checkout module for demonstrating the SENTINEL release review flow. It uses Node's built-in test runner, so it needs no third-party packages.

## Requirements

- Node.js 18 or later
- npm

## Run the app

```bash
npm start -- 100 10
```

The example prints the total after applying the discount.

## Run tests

```bash
npm test
```

The suite covers percentage discounts, rounding, and invalid inputs. The project is intentionally small so a controlled code change can be introduced later and reviewed by SENTINEL.
