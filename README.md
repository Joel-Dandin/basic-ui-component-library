# Arcadia UI Component Library

A progressive, human-centered UI component library built with **Base UI**, **Tailwind CSS**, and **React**. Following the [Arcadia Atelier Design System](../custom-design-system/) principles of **Reduced**, **Clear**, and **Human-Centric** design.

## Design Principles

- **Reduced** — Calm composition, essential elements, minimal visual noise
- **Clear** — Confident hierarchy, legible typography, unambiguous messaging  
- **Human-Centric** — Intuitive interactions, inclusive access, emotionally resonant visuals

## Features

✨ **Accessible by Default** — Built on Base UI with WCAG 2.1 AA compliance  
🎨 **Design Token Based** — Direct implementation of Arcadia design tokens  
🌓 **Dark Mode Support** — Seamless light/dark theme switching  
⚡ **Performance Optimized** — Tree-shakeable exports, minimal bundle size  
🎯 **Type Safe** — Full TypeScript support  
📦 **Modern Stack** — Vite, React 18, Tailwind CSS v4

## Tech Stack

- **[Base UI](https://base-ui.com/)** — Unstyled, accessible React components
- **[Tailwind CSS v4](https://tailwindcss.com/)** — Utility-first CSS framework
- **[Lucide React](https://lucide.dev/)** — Beautiful, consistent icons
- **[CVA](https://cva.style/)** — Class variance authority for component variants
- **[Tailwind Merge](https://github.com/dcastil/tailwind-merge)** — Conflict-free class merging

## Components

- ✅ **Button** — Primary, secondary, tertiary variants with full accessibility
- ✅ **Card** — Flexible content containers with interactive variants
- ✅ **Switch** — Accessible toggle with smooth animations
- ✅ **Checkbox** — Selection control with indeterminate state support
- ✅ **Theme Provider** — Light/dark/system theme management

## Installation

```bash
npm install
```

## Development

Start the development server with hot reload:

```bash
npm run dev
```

This will start Vite dev server at `http://localhost:5173` with a comprehensive demo showcasing all components.

### Code Quality

This project uses industry-standard tools for code quality:

```bash
# Run all quality checks (type-check + lint + format)
npm run quality

# Individual checks
npm run type-check  # TypeScript type checking
npm run lint        # ESLint code analysis
npm run lint:fix    # Auto-fix linting issues
npm run format      # Format code with Prettier
npm run format:check # Check formatting
```

See [CODE_QUALITY.md](./CODE_QUALITY.md) for detailed documentation on our linting, formatting, and code standards.

## Build

Build the library for production:

```bash
npm run build
```

This creates:
- Compiled JavaScript in `dist/`
- Type declarations
- Optimized CSS bundle

## Usage

### Basic Example

```tsx
import { Button, Card, CardHeader, CardTitle, ThemeProvider } from 'arcadia-ui'
import 'arcadia-ui/styles.css'

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <Card>
        <CardHeader>
          <CardTitle>Welcome to Arcadia UI</CardTitle>
        </CardHeader>
        <Button variant="primary">Get Started</Button>
      </Card>
    </ThemeProvider>
  )
}
```

### Button Variants

```tsx
<Button variant="primary" size="md">Primary Action</Button>
<Button variant="secondary" size="md">Secondary Action</Button>
<Button variant="tertiary" size="md">Text Link</Button>
```

### Form Controls

```tsx
<Switch 
  checked={enabled} 
  onCheckedChange={setEnabled}
  aria-label="Enable notifications"
/>

<Checkbox 
  checked={accepted}
  onCheckedChange={setAccepted}
  aria-label="Accept terms"
/>
```

### Theme Switching

```tsx
import { useTheme } from 'arcadia-ui'

function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  
  return (
    <Button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      Toggle Theme
    </Button>
  )
}
```

## Accessibility

All components follow WCAG 2.1 AA standards:

- ✅ Keyboard navigation (Tab, Space, Enter, Arrow keys)
- ✅ Focus visible indicators (2px accent outline)
- ✅ Screen reader support (semantic HTML + ARIA)
- ✅ Proper color contrast ratios
- ✅ Respects `prefers-reduced-motion`
- ✅ Touch-friendly target sizes (minimum 44x44px)

## Design Tokens

The library implements Arcadia design tokens:

### Colors
- Brand: White (#FFFFFF), Black (#0A0A0B), Accent (#007EA7)
- Greys: 100-900 scale
- Signals: Success, Warning, Error

### Typography
- Font: Inter with fallbacks
- Scale: Display XL → Caption (10 sizes)
- Line heights optimized for readability

### Spacing
- Base unit: 4px
- Scale: 4, 8, 12, 16, 24, 32, 48, 64px

### Border Radius
- xs (2px), sm (6px), md (10px), lg (14px), pill (999px)

### Shadows
- 5 elevation levels (0-4)
- Subtle, reduced visual noise

## Project Structure

```
src/
├── components/
│   ├── button.tsx         # Button component with variants
│   ├── card.tsx           # Card container components
│   ├── checkbox.tsx       # Checkbox with Base UI
│   ├── switch.tsx         # Switch toggle component
│   └── theme-provider.tsx # Theme context provider
├── lib/
│   └── utils.ts           # Utility functions (cn)
├── styles.css             # Global styles and Tailwind imports
├── App.tsx                # Demo application
├── main.tsx               # React entry point
└── index.ts               # Library exports
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

This library follows the Arcadia Atelier Design System. When adding new components:

1. Review design specifications in `/home/joel/Data/Projects/custom-design-system/`
2. Use Base UI for foundational accessibility
3. Implement design tokens from Tailwind config
4. Ensure WCAG 2.1 AA compliance
5. Add comprehensive examples to demo app

## References

- [Arcadia Design System](../custom-design-system/)
- [Base UI Documentation](https://base-ui.com/)
- [Audi Design System](https://react.ui.audi/) (inspiration reference)

## License

MIT

---

**Arcadia Motors** — *Clarity in Motion*
