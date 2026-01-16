/**
 * Chart components for Recharts integration
 * Provides theme-aware, styled wrappers that match the component library design system
 */

import * as React from 'react'
import {
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  CartesianGrid,
  XAxis as RechartsXAxis,
  YAxis as RechartsYAxis,
  Legend as RechartsLegend,
} from 'recharts'
import type {
  TooltipProps,
  CartesianGridProps,
  XAxisProps,
  YAxisProps,
  LegendProps,
} from 'recharts'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { useTheme } from './theme-provider'
import {
  getChartColors,
  defaultChartConfig,
  type ChartTheme,
} from '@/lib/chart-config'

/* --------------------------------- */
/* Chart Container                   */
/* --------------------------------- */

const chartContainerVariants = cva(
  'w-full rounded-md bg-brand-white dark:bg-brand-black transition-colors',
  {
    variants: {
      variant: {
        default: 'border border-grey-200 dark:border-grey-800 p-4',
        ghost: '',
        card: 'border border-grey-200 dark:border-grey-800 shadow-elevation2 p-6',
      },
      size: {
        sm: 'h-[200px]',
        md: 'h-[300px]',
        lg: 'h-[400px]',
        xl: 'h-[500px]',
        auto: 'h-auto',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

export interface ChartContainerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>,
    VariantProps<typeof chartContainerVariants> {
  children: React.ReactNode
  aspect?: number
}

/**
 * ChartContainer - Wrapper component for Recharts charts
 * Provides consistent styling and theme integration
 * 
 * @example
 * ```tsx
 * <ChartContainer variant="card" size="lg">
 *   <LineChart data={data}>
 *     <Line dataKey="value" stroke={getAutoColor(0, theme)} />
 *   </LineChart>
 * </ChartContainer>
 * ```
 */
export const ChartContainer = React.forwardRef<HTMLDivElement, ChartContainerProps>(
  ({ className, variant, size, children, aspect, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(chartContainerVariants({ variant, size }), className)}
        {...props}
      >
        <ResponsiveContainer width="100%" height="100%" aspect={aspect}>
          {children}
        </ResponsiveContainer>
      </div>
    )
  }
)

ChartContainer.displayName = 'ChartContainer'

/* --------------------------------- */
/* Chart Tooltip                     */
/* --------------------------------- */

export interface ChartTooltipProps extends TooltipProps<any, any> {
  labelFormatter?: (label: any) => React.ReactNode
  valueFormatter?: (value: any, name: string) => React.ReactNode
}

/**
 * ChartTooltip - Styled tooltip component for charts
 * Automatically applies theme-aware styling
 * 
 * @example
 * ```tsx
 * <LineChart data={data}>
 *   <ChartTooltip />
 *   <Line dataKey="value" />
 * </LineChart>
 * ```
 */
export function ChartTooltip({
  labelFormatter,
  valueFormatter,
  ...props
}: ChartTooltipProps) {
  const { resolvedTheme } = useTheme()
  const colors = getChartColors(resolvedTheme as ChartTheme)

  return (
    <RechartsTooltip
      contentStyle={{
        backgroundColor: resolvedTheme === 'dark' ? '#2F353B' : '#FFFFFF',
        border: `1px solid ${resolvedTheme === 'dark' ? '#4A525B' : '#E9EBEE'}`,
        borderRadius: defaultChartConfig.tooltip.borderRadius,
        padding: defaultChartConfig.tooltip.padding,
        boxShadow: defaultChartConfig.tooltip.shadow,
        color: resolvedTheme === 'dark' ? '#FFFFFF' : '#0A0A0B',
        fontFamily: defaultChartConfig.typography.fontFamily,
        fontSize: defaultChartConfig.typography.fontSize.medium,
      }}
      labelStyle={{
        color: colors.foreground,
        fontWeight: 600,
        marginBottom: 4,
      }}
      itemStyle={{
        color: colors.muted,
        padding: '2px 0',
      }}
      cursor={{
        stroke: colors.muted,
        strokeWidth: 1,
        strokeDasharray: '5 5',
      }}
      labelFormatter={labelFormatter}
      formatter={valueFormatter}
      {...props}
    />
  )
}

ChartTooltip.displayName = 'ChartTooltip'

/* --------------------------------- */
/* Chart Grid                        */
/* --------------------------------- */

export interface ChartGridProps extends CartesianGridProps {}

/**
 * ChartGrid - Styled grid component for Cartesian charts
 * Automatically applies theme-aware colors
 * 
 * @example
 * ```tsx
 * <LineChart data={data}>
 *   <ChartGrid />
 *   <Line dataKey="value" />
 * </LineChart>
 * ```
 */
export function ChartGrid(props: ChartGridProps) {
  const { resolvedTheme } = useTheme()
  const colors = getChartColors(resolvedTheme as ChartTheme)

  return (
    <CartesianGrid
      stroke={colors.grid}
      strokeDasharray={defaultChartConfig.grid.strokeDasharray}
      strokeWidth={defaultChartConfig.grid.strokeWidth}
      {...props}
    />
  )
}

ChartGrid.displayName = 'ChartGrid'

/* --------------------------------- */
/* Chart Axes                        */
/* --------------------------------- */

export interface ChartXAxisProps extends XAxisProps {}
export interface ChartYAxisProps extends YAxisProps {}

/**
 * ChartXAxis - Styled X-axis component
 * Automatically applies theme-aware colors and typography
 */
export function ChartXAxis(props: ChartXAxisProps) {
  const { resolvedTheme } = useTheme()
  const colors = getChartColors(resolvedTheme as ChartTheme)

  return (
    <RechartsXAxis
      stroke={colors.axis}
      tick={{
        fill: colors.axis,
        fontSize: defaultChartConfig.typography.fontSize.small,
        fontFamily: defaultChartConfig.typography.fontFamily,
      }}
      tickLine={{ stroke: colors.grid }}
      axisLine={{ stroke: colors.grid }}
      tickSize={defaultChartConfig.axis.tickSize}
      tickMargin={defaultChartConfig.axis.tickMargin}
      {...props}
    />
  )
}

ChartXAxis.displayName = 'ChartXAxis'

/**
 * ChartYAxis - Styled Y-axis component
 * Automatically applies theme-aware colors and typography
 */
export function ChartYAxis(props: ChartYAxisProps) {
  const { resolvedTheme } = useTheme()
  const colors = getChartColors(resolvedTheme as ChartTheme)

  return (
    <RechartsYAxis
      stroke={colors.axis}
      tick={{
        fill: colors.axis,
        fontSize: defaultChartConfig.typography.fontSize.small,
        fontFamily: defaultChartConfig.typography.fontFamily,
      }}
      tickLine={{ stroke: colors.grid }}
      axisLine={{ stroke: colors.grid }}
      tickSize={defaultChartConfig.axis.tickSize}
      tickMargin={defaultChartConfig.axis.tickMargin}
      {...props}
    />
  )
}

ChartYAxis.displayName = 'ChartYAxis'

/* --------------------------------- */
/* Chart Legend                      */
/* --------------------------------- */

export interface ChartLegendProps extends LegendProps {}

/**
 * ChartLegend - Styled legend component
 * Automatically applies theme-aware styling
 */
export function ChartLegend(props: ChartLegendProps) {
  const { resolvedTheme } = useTheme()
  const colors = getChartColors(resolvedTheme as ChartTheme)

  return (
    <RechartsLegend
      wrapperStyle={{
        paddingTop: 16,
        fontSize: defaultChartConfig.typography.fontSize.small,
        fontFamily: defaultChartConfig.typography.fontFamily,
        color: colors.foreground,
      }}
      iconType="circle"
      {...props}
    />
  )
}

ChartLegend.displayName = 'ChartLegend'

/* --------------------------------- */
/* Exports                           */
/* --------------------------------- */

// Re-export Recharts components for convenience
export {
  LineChart,
  BarChart,
  AreaChart,
  PieChart,
  RadarChart,
  ScatterChart,
  ComposedChart,
  Line,
  Bar,
  Area,
  Pie,
  Radar,
  Scatter,
  Cell,
  RadialBarChart,
  RadialBar,
} from 'recharts'
