/**
 * Meter Component
 * 
 * A graphical display of a numeric value within a range, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Visual indicator with track
 * - Formatted value display
 * - Min/max range support
 * - Locale-aware number formatting
 * - WCAG 2.1 AA compliant
 * 
 * @example
 * ```tsx
 * <Meter.Root value={75} min={0} max={100}>
 *   <Meter.Label>Storage Used</Meter.Label>
 *   <Meter.Track>
 *     <Meter.Indicator />
 *   </Meter.Track>
 *   <Meter.Value />
 * </Meter.Root>
 * ```
 */

import * as React from 'react'
import { Meter as BaseMeter } from '@base-ui/react/meter'
import { cn } from '../lib/utils'

// Root
interface MeterRootProps extends React.ComponentPropsWithoutRef<typeof BaseMeter.Root> {
  className?: string
}

const MeterRoot = React.forwardRef<HTMLDivElement, MeterRootProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseMeter.Root
        ref={ref}
        className={cn('w-full', className)}
        {...props}
      />
    )
  }
)

MeterRoot.displayName = 'Meter.Root'

// Label
interface MeterLabelProps extends React.ComponentPropsWithoutRef<typeof BaseMeter.Label> {
  className?: string
}

const MeterLabel = React.forwardRef<HTMLSpanElement, MeterLabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseMeter.Label
        ref={ref}
        className={cn(
          'text-sm font-medium text-grey-900 dark:text-grey-100',
          'mb-2 block',
          className
        )}
        {...props}
      />
    )
  }
)

MeterLabel.displayName = 'Meter.Label'

// Track
interface MeterTrackProps extends React.ComponentPropsWithoutRef<typeof BaseMeter.Track> {
  className?: string
}

const MeterTrack = React.forwardRef<HTMLDivElement, MeterTrackProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseMeter.Track
        ref={ref}
        className={cn(
          'relative h-2 w-full overflow-hidden rounded-pill',
          'bg-grey-300 dark:bg-grey-700',
          className
        )}
        {...props}
      />
    )
  }
)

MeterTrack.displayName = 'Meter.Track'

// Indicator
interface MeterIndicatorProps extends React.ComponentPropsWithoutRef<typeof BaseMeter.Indicator> {
  className?: string
}

const MeterIndicator = React.forwardRef<HTMLDivElement, MeterIndicatorProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseMeter.Indicator
        ref={ref}
        className={cn(
          'h-full bg-brand-accent transition-all duration-300',
          className
        )}
        style={{
          width: 'calc(var(--meter-value) / var(--meter-max) * 100%)',
        }}
        {...props}
      />
    )
  }
)

MeterIndicator.displayName = 'Meter.Indicator'

// Value
interface MeterValueProps extends React.ComponentPropsWithoutRef<typeof BaseMeter.Value> {
  className?: string
}

const MeterValue = React.forwardRef<HTMLSpanElement, MeterValueProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseMeter.Value
        ref={ref}
        className={cn(
          'mt-1 block text-xs text-grey-600 dark:text-grey-400',
          className
        )}
        {...props}
      />
    )
  }
)

MeterValue.displayName = 'Meter.Value'

// Export compound component
export const Meter = {
  Root: MeterRoot,
  Label: MeterLabel,
  Track: MeterTrack,
  Indicator: MeterIndicator,
  Value: MeterValue,
}

export type {
  MeterRootProps,
  MeterLabelProps,
  MeterTrackProps,
  MeterIndicatorProps,
  MeterValueProps,
}
