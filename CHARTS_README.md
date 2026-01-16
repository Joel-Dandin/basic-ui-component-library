# Charts Integration

Recharts has been successfully integrated into the component library with theme-aware styling that matches the Arcadia design system.

## Features

✅ **Automatic theme-aware coloring** - Charts automatically adapt to light/dark mode
✅ **Auto-color assignment** - Simple utility to assign colors from your brand palette
✅ **Consistent styling** - Matches your design system tokens (spacing, typography, shadows)
✅ **CVA-based variants** - ChartContainer supports multiple variants and sizes
✅ **Re-exported components** - All Recharts components available through your library

## Installation

Recharts is already installed as a dependency:

```bash
npm install recharts
```

## Components

### ChartContainer

Main wrapper component that provides consistent styling and theme integration.

```tsx
<ChartContainer variant="card" size="lg">
  <LineChart data={data}>
    <Line dataKey="value" stroke={getAutoColor(0, theme)} />
  </LineChart>
</ChartContainer>
```

**Variants:**
- `default` - Border with padding
- `ghost` - No styling (for custom containers)
- `card` - Card-style with shadow

**Sizes:**
- `sm` - 200px height
- `md` - 300px height (default)
- `lg` - 400px height
- `xl` - 500px height
- `auto` - Flexible height

### Styled Components

All components automatically apply theme-aware styling:

- `ChartTooltip` - Themed tooltip with your design tokens
- `ChartGrid` - Grid lines using your color palette
- `ChartXAxis` / `ChartYAxis` - Themed axes with consistent typography
- `ChartLegend` - Styled legend

### Re-exported Recharts Components

All Recharts components are available:
- `LineChart`, `BarChart`, `AreaChart`, `PieChart`, `RadarChart`, etc.
- `Line`, `Bar`, `Area`, `Pie`, `Radar`, `Scatter`, etc.
- `Cell`, `RadialBarChart`, `RadialBar`

## Color System

### Theme-Aware Colors

The integration includes carefully crafted color palettes for both light and dark modes:

**Light Mode:**
- Brand: `#007EA7`, `#00A870`, `#FFB400`, grey scale
- Signal: Success, Warning, Error, Accent
- Monochrome: Grey scale variations
- Sequential: Gradient from brand accent

**Dark Mode:**
- Adjusted brightness for optimal visibility on dark backgrounds
- Maintains brand identity while ensuring readability

### Auto-Color Assignment

Use `getAutoColor()` to automatically assign colors from your brand palette:

```tsx
import { getAutoColor } from '@/lib/chart-config'
import { useTheme } from '@/components/theme-provider'

function MyChart() {
  const { resolvedTheme } = useTheme()
  
  return (
    <ChartContainer>
      <LineChart data={data}>
        <Line dataKey="series1" stroke={getAutoColor(0, resolvedTheme)} />
        <Line dataKey="series2" stroke={getAutoColor(1, resolvedTheme)} />
        <Line dataKey="series3" stroke={getAutoColor(2, resolvedTheme)} />
      </LineChart>
    </ChartContainer>
  )
}
```

### Get Color Array

For multiple series, generate an array of colors:

```tsx
import { getColorArray } from '@/lib/chart-config'

const colors = getColorArray(5, resolvedTheme)
// Returns: ['#007EA7', '#00A870', '#FFB400', '#6A7480', '#B8BEC6']

data.map((item, i) => (
  <Bar key={item.name} dataKey={item.name} fill={colors[i]} />
))
```

### Color Palettes

Choose from different palettes:

```tsx
// Brand palette (default)
getAutoColor(0, theme, 'brand')

// Signal colors (status/categorical)
getAutoColor(0, theme, 'signal')

// Monochrome (subtle/secondary)
getAutoColor(0, theme, 'monochrome')

// Sequential (gradients/heatmaps)
getAutoColor(0, theme, 'sequential')
```

## Examples

### Line Chart

```tsx
import {
  ChartContainer,
  ChartTooltip,
  ChartGrid,
  ChartXAxis,
  ChartYAxis,
  ChartLegend,
  LineChart,
  Line,
} from '@/components/chart'
import { getAutoColor } from '@/lib/chart-config'
import { useTheme } from '@/components/theme-provider'

function RevenueChart() {
  const { resolvedTheme } = useTheme()
  
  const data = [
    { month: 'Jan', revenue: 4000, profit: 2400 },
    { month: 'Feb', revenue: 3000, profit: 1398 },
    { month: 'Mar', revenue: 5000, profit: 3800 },
  ]

  return (
    <ChartContainer variant="card" size="md">
      <LineChart data={data}>
        <ChartGrid />
        <ChartXAxis dataKey="month" />
        <ChartYAxis />
        <ChartTooltip />
        <ChartLegend />
        <Line
          type="monotone"
          dataKey="revenue"
          stroke={getAutoColor(0, resolvedTheme)}
          strokeWidth={2}
        />
        <Line
          type="monotone"
          dataKey="profit"
          stroke={getAutoColor(1, resolvedTheme)}
          strokeWidth={2}
        />
      </LineChart>
    </ChartContainer>
  )
}
```

### Bar Chart

```tsx
function SalesChart() {
  const { resolvedTheme } = useTheme()
  
  const data = [
    { category: 'Electronics', sales: 4000 },
    { category: 'Clothing', sales: 3000 },
    { category: 'Food', sales: 2000 },
  ]

  return (
    <ChartContainer>
      <BarChart data={data}>
        <ChartGrid />
        <ChartXAxis dataKey="category" />
        <ChartYAxis />
        <ChartTooltip />
        <Bar
          dataKey="sales"
          fill={getAutoColor(0, resolvedTheme)}
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ChartContainer>
  )
}
```

### Pie Chart

```tsx
function MarketShareChart() {
  const { resolvedTheme } = useTheme()
  
  const data = [
    { name: 'Product A', value: 400 },
    { name: 'Product B', value: 300 },
    { name: 'Product C', value: 200 },
  ]

  return (
    <ChartContainer>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={80}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={getAutoColor(index, resolvedTheme)}
            />
          ))}
        </Pie>
        <ChartTooltip />
      </PieChart>
    </ChartContainer>
  )
}
```

## Configuration

Default chart configuration is available in `src/lib/chart-config.ts`:

```tsx
export const defaultChartConfig = {
  margin: {
    top: 16,    // spacing-4
    right: 24,  // spacing-6
    bottom: 24, // spacing-6
    left: 24,   // spacing-6
  },
  grid: {
    strokeDasharray: '3 3',
    strokeWidth: 1,
  },
  axis: {
    strokeWidth: 1,
    tickSize: 6,
    tickMargin: 8,
  },
  tooltip: {
    borderRadius: 10, // border-radius-md
    padding: 12,
    shadow: '0 4px 12px rgba(0,0,0,0.12)', // elevation3
  },
  animation: {
    duration: 200,
    easing: 'ease-in-out',
  },
  typography: {
    fontFamily: 'Inter, -apple-system, ...',
    fontSize: {
      small: 12,  // caption
      medium: 14, // body-s
      large: 16,  // body-m
    },
  },
}
```

## Color Reference

### Light Mode Palette

```tsx
brand: [
  '#007EA7', // brand-accent (teal)
  '#00A870', // success (green)
  '#FFB400', // warning (amber)
  '#6A7480', // grey-600
  '#B8BEC6', // grey-400
  '#9099A4', // grey-500
]

signal: [
  '#00A870', // success
  '#FFB400', // warning
  '#D0021B', // error
  '#007EA7', // brand-accent
]
```

### Dark Mode Palette

```tsx
brand: [
  '#00ABE0', // Lighter teal
  '#00C899', // Lighter success
  '#FFC933', // Lighter warning
  '#9099A4', // grey-500
  '#6A7480', // grey-600
  '#B8BEC6', // grey-400
]

signal: [
  '#00C899', // success
  '#FFC933', // warning
  '#FF3347', // error
  '#00ABE0', // accent
]
```

## Integration with Existing Components

Charts seamlessly integrate with your existing Card components:

```tsx
<Card>
  <CardHeader>
    <CardTitle>Revenue Trends</CardTitle>
    <CardDescription>Monthly revenue over time</CardDescription>
  </CardHeader>
  <CardContent>
    <ChartContainer variant="ghost" size="auto">
      <LineChart data={data}>
        {/* chart content */}
      </LineChart>
    </ChartContainer>
  </CardContent>
</Card>
```

## TypeScript Support

Full TypeScript support with exported types:

```tsx
import type {
  ChartContainerProps,
  ChartTooltipProps,
  ChartConfig,
  ChartTheme,
} from '@/components/chart'
```

## Design System Alignment

All charts follow your Arcadia design system:

- **Colors**: Brand accent, success, warning, error, grey scale
- **Typography**: Inter font with body-s, body-m sizes
- **Spacing**: 4px base unit (spacing-4, spacing-6)
- **Shadows**: elevation3 for tooltips
- **Border Radius**: 10px (border-radius-md)
- **Animations**: 200ms ease-in-out

## Demo

Visit `http://localhost:5173/` to see the charts in action with live theme switching!
