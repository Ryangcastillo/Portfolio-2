# Tailwind + React + Vite Integration Status

## Quick Summary
- Tailwind CSS v4 is fully integrated with Vite 5 and React 18.
- Always review the latest terminal or browser error logs before proposing a fix.
- Configurations are minimal by design; any change must preserve the current simplicity unless a documented issue demands otherwise.

## Key Configuration Snapshots

### `tailwind.config.js`
```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
}
```

### `postcss.config.js`
```javascript
export default {
  plugins: {
    autoprefixer: {},
  },
}
```

### `vite.config.js`
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
})
```

## Maintenance Procedure
1. Capture the symptom and attach relevant log excerpts.
2. Audit `tailwind.config.js`, `postcss.config.js`, and `vite.config.js` for accidental drift.
3. Apply the smallest viable change with ≥95% confidence.
4. Run `npm run lint` and `npm run build`. Treat a passing run as a regression test checkpoint and record it below.
5. Update this document with what changed, the error (if any), and the resolution.
6. If the issue persists, consult logs again before attempting alternative fixes.

## Regression Test Log
| Date (UTC) | Trigger | `npm run lint` | `npm run build` | Notes |
|------------|---------|----------------|-----------------|-------|
| 2025-09-23 00:56 UTC | Documentation refresh | Fail (missing ESLint config) | Pass (1.14s) | Lint blocked by absent ESLint config; build succeeded. |
| 2025-09-23 01:04 UTC | Modular architecture updates | Not Run (no ESLint config) | Pass (1.07s) | Build succeeded after data extraction and theme context migration. |
| 2025-09-23 01:35 UTC | ESLint setup & data modularization | Pass | Pass (1.16s) | Lint clean with new config; build stable after project data refactor. |

## Troubleshooting Reminders
- Missing styles usually stem from incorrect import order or content globs—verify before editing components.
- Lint script uses `.eslintrc.cjs`; update the rule set there when introducing new patterns before running `npm run lint`.
- Unexpected purging of classes often signals dynamic class names without safelisting; log the offending pattern when discovered.
- When HMR becomes slow, clear the `.vite` cache and re-run the dev server before touching configs.

Maintain this file as the single source of truth for Tailwind/PostCSS/Vite status so the team avoids conflicting guidance.
