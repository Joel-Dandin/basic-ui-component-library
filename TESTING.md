# Testing Guide

This document describes the testing infrastructure and practices for the Arcadia UI Component Library.

## Overview

The project uses **Vitest** and **React Testing Library** for component testing, following industry-standard practices and ensuring comprehensive coverage of all components.

## Testing Stack

- **[Vitest](https://vitest.dev/)** - Fast unit test framework powered by Vite
- **[React Testing Library](https://testing-library.com/react)** - Testing library that encourages good testing practices
- **[@testing-library/jest-dom](https://github.com/testing-library/jest-dom)** - Custom matchers for DOM assertions
- **[@testing-library/user-event](https://testing-library.com/docs/user-event/intro)** - Simulates user interactions
- **[jsdom](https://github.com/jsdom/jsdom)** - DOM implementation for Node.js

## Running Tests

```bash
# Run tests in watch mode (for development)
npm test

# Run tests once (for CI)
npm test -- --run

# Run tests with UI
npm run test:ui

# Run tests with coverage report
npm run test:coverage
```

## Test Structure

All test files follow the naming convention `*.test.tsx` and are co-located with their respective components:

```
src/
├── components/
│   ├── button.tsx
│   ├── button.test.tsx
│   ├── card.tsx
│   ├── card.test.tsx
│   └── ...
└── test/
    ├── setup.ts           # Test configuration and global mocks
    └── test-utils.tsx     # Custom render functions and utilities
```

## Test Categories

Each component test suite follows a consistent structure:

### 1. Rendering Tests
- Component renders correctly
- Children are displayed
- Custom className is applied
- Ref forwarding works

### 2. Variant Tests (if applicable)
- All variants render correctly
- Variant-specific classes are applied

### 3. Size Tests (if applicable)
- All size options work
- Size-specific classes are applied

### 4. State Tests
- Controlled vs uncontrolled modes
- Default values work correctly
- State changes reflect in UI

### 5. Interaction Tests
- Click handlers work
- Keyboard navigation functions
- Form submission works
- Disabled states prevent interaction

### 6. Accessibility Tests
- Proper ARIA attributes
- Keyboard accessibility
- Screen reader support
- Focus management
- Required and validation states

### 7. Styling Tests
- CSS classes are applied correctly
- Dark mode classes are present
- Transitions and animations exist

## Testing Best Practices

### Use Testing Library Queries

Follow the [Testing Library priority](https://testing-library.com/docs/queries/about/#priority) when selecting elements:

1. `getByRole` - Best for accessibility
2. `getByLabelText` - Good for form fields
3. `getByPlaceholderText` - For inputs with placeholders
4. `getByText` - For non-interactive elements
5. `getByTestId` - Last resort

```typescript
// ✅ Good
const button = screen.getByRole('button', { name: /submit/i })

// ❌ Avoid
const button = container.querySelector('.submit-button')
```

### Simulate User Interactions

Use `@testing-library/user-event` for realistic user interactions:

```typescript
import userEvent from '@testing-library/user-event'

it('should toggle when clicked', async () => {
  const user = userEvent.setup()
  render(<Toggle>Toggle</Toggle>)
  
  await user.click(screen.getByRole('button'))
  // assertions...
})
```

### Test Accessibility

Always include accessibility tests:

```typescript
it('should have proper ARIA attributes', () => {
  render(<Slider value={50} aria-label="Volume" />)
  const slider = screen.getByRole('slider')
  
  expect(slider).toHaveAttribute('aria-valuenow', '50')
  expect(slider).toHaveAttribute('aria-label', 'Volume')
})
```

### Test Keyboard Navigation

Verify keyboard interactions work:

```typescript
it('should be keyboard accessible', async () => {
  const user = userEvent.setup()
  render(<Button onClick={handleClick}>Click me</Button>)
  
  const button = screen.getByRole('button')
  button.focus()
  await user.keyboard('{Enter}')
  
  expect(handleClick).toHaveBeenCalled()
})
```

### Mock External Dependencies

Global mocks are set up in `src/test/setup.ts`:

```typescript
// Mock window.matchMedia for theme detection
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
})
```

## Component-Specific Testing Patterns

### Base UI Components

Components built with Base UI may render differently than native HTML elements:

```typescript
// Base UI components may use data-* attributes
expect(checkbox).toHaveAttribute('data-checked')

// Instead of native disabled attribute
expect(switch).toHaveAttribute('aria-disabled', 'true')

// Callbacks may include metadata
const handleChange = vi.fn()
// ...
expect(handleChange.mock.calls[0][0]).toBe(true)
```

### Form Components

Test form integration:

```typescript
it('should support form submission', () => {
  const { container } = render(
    <form>
      <Input name="email" aria-label="Email" />
    </form>
  )
  
  const input = screen.getByLabelText('Email')
  expect(input).toHaveAttribute('name', 'email')
})
```

### Controlled Components

Test both controlled and uncontrolled modes:

```typescript
// Controlled
it('should work as controlled component', async () => {
  const TestComponent = () => {
    const [value, setValue] = React.useState(false)
    return <Switch checked={value} onCheckedChange={setValue} />
  }
  
  render(<TestComponent />)
  // test interactions...
})

// Uncontrolled
it('should work as uncontrolled component', () => {
  render(<Switch defaultChecked={true} />)
  // test interactions...
})
```

## Coverage Goals

We aim for high test coverage across all components:

- **Statements**: > 80%
- **Branches**: > 80%
- **Functions**: > 80%
- **Lines**: > 80%

Run `npm run test:coverage` to see coverage reports.

## Common Testing Patterns

### Testing Variants

```typescript
describe('Variants', () => {
  it('should render primary variant', () => {
    render(<Button variant="primary">Primary</Button>)
    expect(screen.getByRole('button')).toHaveClass('bg-brand-accent')
  })
})
```

### Testing User Interactions

```typescript
describe('Interactions', () => {
  it('should call onClick when clicked', async () => {
    const handleClick = vi.fn()
    const user = userEvent.setup()
    render(<Button onClick={handleClick}>Click</Button>)
    
    await user.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})
```

### Testing Conditional Rendering

```typescript
it('should render indicator when checked', () => {
  const { container } = render(<Checkbox checked={true} />)
  const indicator = container.querySelector('svg')
  expect(indicator).toBeInTheDocument()
})
```

## Debugging Tests

### Use screen.debug()

```typescript
it('should render correctly', () => {
  render(<MyComponent />)
  screen.debug() // Prints DOM structure
})
```

### Use Vitest UI

```bash
npm run test:ui
```

Opens an interactive UI to debug and visualize tests.

### Query Failures

When a query fails, Testing Library provides helpful error messages showing available elements:

```
Unable to find an accessible element with the role "button"

Here are the accessible roles:

  heading:
  Name "My Heading":
  <h1 />
```

## Writing New Tests

When adding a new component, create a test file with this template:

```typescript
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@/test/test-utils'
import userEvent from '@testing-library/user-event'
import * as React from 'react'
import { MyComponent } from './my-component'

describe('MyComponent', () => {
  describe('Rendering', () => {
    it('should render correctly', () => {
      render(<MyComponent>Content</MyComponent>)
      expect(screen.getByText('Content')).toBeInTheDocument()
    })
  })

  describe('Interactions', () => {
    // interaction tests...
  })

  describe('Accessibility', () => {
    // a11y tests...
  })
})
```

## Continuous Integration

Tests automatically run on:
- Every push to a branch
- Every pull request
- Before merging to main

CI configuration ensures all tests pass before code can be merged.

## Additional Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library Documentation](https://testing-library.com/react)
- [Testing Library Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [Base UI Documentation](https://base-ui.com/)
