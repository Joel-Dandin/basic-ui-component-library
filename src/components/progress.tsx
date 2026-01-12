import { Progress as BaseProgress } from '@base-ui/react/progress'
import * as React from 'react'
import { cn } from '@/lib/utils'

/**
 * Progress component built with Base UI for accessibility
 * Implements Arcadia design system progress indicators
 *
 * Features:
 * - Screen reader support with aria-valuenow
 * - Determinate and indeterminate states
 * - Smooth animations
 *
 * @example
 * ```tsx
 * // Determinate progress
 * <Progress value={60} max={100} />
 *
 * // Indeterminate progress
 * <Progress value={null} />
 * ```
 */

export interface ProgressProps extends Omit<
  React.ComponentPropsWithoutRef<typeof BaseProgress.Root>,
  'value' | 'max'
> {
  value?: number | null
  max?: number
  className?: string
  indicatorClassName?: string
  'aria-label'?: string
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value = null, max = 100, indicatorClassName, ...props }, ref) => {
    return (
      <BaseProgress.Root
        ref={ref}
        value={value}
        max={max}
        className={cn(
          'relative h-2 w-full overflow-hidden rounded-pill bg-grey-300 dark:bg-grey-700',
          className
        )}
        {...props}
      >
        <BaseProgress.Track className="h-full w-full">
          <BaseProgress.Indicator
            className={cn(
              'h-full w-full flex-1 bg-brand-accent transition-all duration-300 ease-in-out',
              'data-indeterminate:animate-pulse',
              indicatorClassName
            )}
            style={{
              transform: value !== null ? `translateX(-${100 - (value || 0)}%)` : undefined,
            }}
          />
        </BaseProgress.Track>
      </BaseProgress.Root>
    )
  }
)

Progress.displayName = 'Progress'

export { Progress }
