# Code Quality Standards

This document describes the linting, formatting, and code quality tools configured for the Arcadia UI component library.

## Overview

We use industry-standard tools to ensure code consistency, prevent bugs, and maintain high quality across the codebase:

- **ESLint** - Static code analysis and linting
- **Prettier** - Code formatting
- **TypeScript** - Type safety and strict type checking

## Tools & Configuration

### ESLint

ESLint is configured with comprehensive rules for React, TypeScript, and accessibility.

**Configuration File:** `eslint.config.js`

**Key Features:**
- React best practices and hooks rules
- TypeScript-specific linting
- Accessibility checks (jsx-a11y)
- Import organization and ordering
- Code quality rules (no-console, prefer-const, etc.)

**Plugins Installed:**
- `@typescript-eslint/eslint-plugin` - TypeScript rules
- `eslint-plugin-react` - React-specific rules
- `eslint-plugin-react-hooks` - React Hooks rules
- `eslint-plugin-react-refresh` - React Fast Refresh validation
- `eslint-plugin-jsx-a11y` - Accessibility rules
- `eslint-plugin-import` - Import/export validation and ordering
- `eslint-plugin-prettier` - Prettier integration

### Prettier

Prettier handles all code formatting automatically.

**Configuration File:** `.prettierrc`

**Settings:**
- Single quotes for strings
- No semicolons
- 2-space indentation
- 100 character line width
- Trailing commas in ES5 style
- LF line endings

### TypeScript

TypeScript is configured with strict mode and additional quality checks.

**Configuration File:** `tsconfig.json`

**Enhanced Checks:**
- `strict: true` - All strict checks enabled
- `noUnusedLocals` - Detect unused local variables
- `noUnusedParameters` - Detect unused function parameters
- `noFallthroughCasesInSwitch` - Prevent switch fallthrough bugs
- `noImplicitReturns` - Require explicit returns
- `noUncheckedIndexedAccess` - Safer index access
- `noImplicitOverride` - Explicit override keyword
- `allowUnusedLabels: false` - No unused labels
- `allowUnreachableCode: false` - No unreachable code

## Available Scripts

### Linting

```bash
# Check for linting errors
npm run lint

# Automatically fix linting errors where possible
npm run lint:fix
```

### Formatting

```bash
# Format all files
npm run format

# Check if files are formatted correctly (useful for CI)
npm run format:check
```

### Type Checking

```bash
# Run TypeScript type checking without emitting files
npm run type-check
```

### Combined Quality Check

```bash
# Run all quality checks (type-check + lint + format:check)
npm run quality
```

This is useful before committing code or in CI pipelines.

## IDE Integration

### VS Code

Install these extensions for the best development experience:

1. **ESLint** (`dbaeumer.vscode-eslint`)
2. **Prettier** (`esbenp.prettier-vscode`)

Recommended VS Code settings (`.vscode/settings.json`):

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "eslint.validate": [
    "javascript",
    "javascriptreact",
    "typescript",
    "typescriptreact"
  ]
}
```

## Rule Categories

### React Rules

- Components must use proper JSX syntax
- Hooks must follow React Hooks rules
- Props validation via TypeScript (no prop-types needed)
- No direct mutation of state
- Proper key usage in lists

### TypeScript Rules

- No unused variables or imports
- Consistent type imports (`import type`)
- No explicit `any` types (warnings)
- Proper error handling
- Type-safe null checks

### Accessibility Rules (A11Y)

All components must meet WCAG 2.1 AA standards:

- Alt text on images
- Proper ARIA attributes
- Semantic HTML
- Keyboard accessibility
- Heading hierarchy
- Label associations

### Import Rules

Imports are automatically organized:

1. External packages (node_modules)
2. Internal modules (@/ paths)
3. Relative imports

Within each group, imports are alphabetically sorted.

### Code Quality Rules

- Prefer `const` over `let`
- Prefer template literals over string concatenation
- No console.log in production (console.warn/error allowed)
- No debugger statements
- Proper equality checks (===)
- Explicit curly braces in control structures

## Common Issues and Solutions

### Issue: Import order errors

**Solution:** Run `npm run lint:fix` to automatically reorder imports.

### Issue: Formatting conflicts

**Solution:** Prettier and ESLint are configured to work together. Run `npm run format` followed by `npm run lint:fix`.

### Issue: Type errors

**Solution:** Check `tsconfig.json` settings and ensure proper type definitions. Run `npm run type-check` to see all type errors.

### Issue: Accessibility warnings

**Solution:** Review jsx-a11y rules and ensure proper ARIA attributes, alt text, and semantic HTML.

## CI/CD Integration

Add this to your CI pipeline to enforce code quality:

```yaml
- name: Install dependencies
  run: npm ci

- name: Run quality checks
  run: npm run quality

- name: Build
  run: npm run build
```

## Current Status

✅ ESLint configured with React, TypeScript, and A11y rules
✅ Prettier configured for consistent formatting  
✅ TypeScript strict mode enabled with enhanced checks  
✅ All quality scripts available  
✅ Build process verified  
✅ 0 errors, 12 acceptable warnings (mostly React Refresh in component library)

## Warnings Explanation

The current 12 warnings are:

1. **React Refresh warnings (10)** - These are expected in a component library where we export both components and utility functions/types from the same files.

2. **TypeScript `any` warnings (2)** - In `toggle-group.tsx` where Base UI types use `any`. These are inherited from the library.

These warnings are acceptable and don't indicate code quality issues.

## Maintenance

- Review and update ESLint rules quarterly
- Keep dependencies up to date
- Monitor new TypeScript strict flags
- Review accessibility guidelines for updates

---

Last updated: 2026-01-12
