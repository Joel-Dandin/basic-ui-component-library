/**
 * Chart configuration and theming utilities for Recharts integration
 * Provides theme-aware color palettes and auto-assignment utilities
 */

export type ChartTheme = 'light' | 'dark'

/**
 * Color palettes for light theme
 * Based on the component library's design tokens
 */
export const lightChartColors = {
  // Primary brand palette - for main data series
  brand: [
    '#007EA7', // brand-accent (teal)
    '#00A870', // success (green)
    '#FFB400', // warning (amber)
    '#6A7480', // grey-600
    '#B8BEC6', // grey-400
    '#9099A4', // grey-500
  ],
  
  // Signal colors - for status/categorical data
  signal: [
    '#00A870', // success
    '#FFB400', // warning
    '#D0021B', // error
    '#007EA7', // brand-accent
  ],
  
  // Monochrome palette - for subtle/secondary charts
  monochrome: [
    '#4A525B', // grey-700
    '#6A7480', // grey-600
    '#9099A4', // grey-500
    '#B8BEC6', // grey-400
    '#D7DBE0', // grey-300
    '#E9EBEE', // grey-200
  ],
  
  // Sequential palette - for gradient/heatmap data
  sequential: [
    '#007EA7',
    '#0095C4',
    '#00ABE0',
    '#5BC4E8',
    '#A8DCF0',
    '#D7F1F9',
  ],
  
  // Individual colors for specific use cases
  accent: '#007EA7',
  success: '#00A870',
  warning: '#FFB400',
  error: '#D0021B',
  muted: '#9099A4',
  grid: '#E9EBEE',
  axis: '#6A7480',
  background: '#FFFFFF',
  foreground: '#0A0A0B',
}

/**
 * Color palettes for dark theme
 * Adjusted for optimal visibility on dark backgrounds
 */
export const darkChartColors = {
  brand: [
    '#00ABE0', // Lighter teal for dark mode
    '#00C899', // Lighter success
    '#FFC933', // Lighter warning
    '#9099A4', // grey-500
    '#6A7480', // grey-600
    '#B8BEC6', // grey-400
  ],
  
  signal: [
    '#00C899',
    '#FFC933',
    '#FF3347',
    '#00ABE0',
  ],
  
  monochrome: [
    '#D7DBE0', // grey-300
    '#B8BEC6', // grey-400
    '#9099A4', // grey-500
    '#6A7480', // grey-600
    '#4A525B', // grey-700
    '#2F353B', // grey-800
  ],
  
  sequential: [
    '#D7F1F9',
    '#A8DCF0',
    '#5BC4E8',
    '#00ABE0',
    '#0095C4',
    '#007EA7',
  ],
  
  accent: '#00ABE0',
  success: '#00C899',
  warning: '#FFC933',
  error: '#FF3347',
  muted: '#9099A4',
  grid: '#4A525B',
  axis: '#9099A4',
  background: '#0A0A0B',
  foreground: '#FFFFFF',
}

/**
 * Get the appropriate color palette based on theme
 */
export function getChartColors(theme: ChartTheme = 'light') {
  return theme === 'dark' ? darkChartColors : lightChartColors
}

/**
 * Auto-assign colors for multiple data series in a chart
 * Cycles through the brand palette for consistent coloring
 * 
 * @param index - The index of the data series
 * @param theme - The current theme ('light' | 'dark')
 * @param palette - Optional palette override ('brand' | 'signal' | 'monochrome')
 * @returns A color string from the appropriate palette
 * 
 * @example
 * // Simple usage - auto-assigns from brand palette
 * <Line dataKey="sales" stroke={getAutoColor(0)} />
 * <Line dataKey="revenue" stroke={getAutoColor(1)} />
 * 
 * // With theme awareness
 * const { resolvedTheme } = useTheme()
 * <Line stroke={getAutoColor(0, resolvedTheme)} />
 * 
 * // Using signal colors
 * <Line stroke={getAutoColor(0, theme, 'signal')} />
 */
export function getAutoColor(
  index: number,
  theme: ChartTheme = 'light',
  palette: 'brand' | 'signal' | 'monochrome' | 'sequential' = 'brand'
): string {
  const colors = getChartColors(theme)[palette]
  return colors[index % colors.length]!
}

/**
 * Generate an array of colors for a specific number of data series
 * 
 * @param count - Number of colors needed
 * @param theme - The current theme
 * @param palette - Color palette to use
 * @returns Array of color strings
 * 
 * @example
 * const colors = getColorArray(5, 'light')
 * data.map((item, i) => <Bar dataKey={item.key} fill={colors[i]} />)
 */
export function getColorArray(
  count: number,
  theme: ChartTheme = 'light',
  palette: 'brand' | 'signal' | 'monochrome' | 'sequential' = 'brand'
): string[] {
  return Array.from({ length: count }, (_, i) => getAutoColor(i, theme, palette))
}

/**
 * Default configuration for chart styling
 * Aligns with the component library's design system
 */
export const defaultChartConfig = {
  // Margin configuration using design system spacing
  margin: {
    top: 16, // spacing-4
    right: 24, // spacing-6
    bottom: 24, // spacing-6
    left: 24, // spacing-6
  },
  
  // Grid styling
  grid: {
    strokeDasharray: '3 3',
    strokeWidth: 1,
  },
  
  // Axis styling
  axis: {
    strokeWidth: 1,
    tickSize: 6,
    tickMargin: 8,
  },
  
  // Tooltip configuration
  tooltip: {
    borderRadius: 10, // border-radius-md
    padding: 12,
    shadow: '0 4px 12px rgba(0,0,0,0.12)', // elevation3
  },
  
  // Animation configuration
  animation: {
    duration: 200, // Matches design system animation duration
    easing: 'ease-in-out',
  },
  
  // Typography
  typography: {
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: {
      small: 12, // caption
      medium: 14, // body-s
      large: 16, // body-m
    },
  },
}

/**
 * Helper to get responsive chart dimensions
 * Based on container size with aspect ratio support
 * 
 * @param aspectRatio - Desired aspect ratio (width/height)
 * @returns Responsive width and height settings for ResponsiveContainer
 */
export function getResponsiveConfig(aspectRatio: number = 16 / 9) {
  return {
    width: '100%',
    aspect: aspectRatio,
  }
}

/**
 * Type definitions for chart configuration
 */
export interface ChartConfig {
  colors?: string[]
  margin?: {
    top?: number
    right?: number
    bottom?: number
    left?: number
  }
  theme?: ChartTheme
}
