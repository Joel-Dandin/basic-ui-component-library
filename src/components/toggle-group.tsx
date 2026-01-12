/**
 * ToggleGroup Component
 *
 * Provides shared state to a series of toggle buttons, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 *
 * Features:
 * - Single or multiple selection
 * - Keyboard navigation (Arrow keys)
 * - Horizontal or vertical orientation
 * - WCAG 2.1 AA compliant
 * - Proper ARIA attributes
 *
 * @example
 * ```tsx
 * <ToggleGroup value={alignment} onValueChange={setAlignment}>
 *   <Toggle value="left"><AlignLeft /></Toggle>
 *   <Toggle value="center"><AlignCenter /></Toggle>
 *   <Toggle value="right"><AlignRight /></Toggle>
 * </ToggleGroup>
 * ```
 */

import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group'
import * as React from 'react'
import { cn } from '../lib/utils'

export interface ToggleGroupProps extends Omit<
  React.ComponentPropsWithoutRef<typeof BaseToggleGroup>,
  'onValueChange'
> {
  className?: string
  onValueChange?: (value: any[]) => void
}

export const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  ({ className, orientation = 'horizontal', onValueChange, ...props }, ref) => {
    return (
      <BaseToggleGroup
        ref={ref}
        orientation={orientation}
        className={cn(
          'inline-flex gap-1',
          'rounded-md border border-grey-300 dark:border-grey-700',
          'p-1',
          orientation === 'vertical' && 'flex-col',
          className
        )}
        onValueChange={(value: unknown) => onValueChange?.(value as any[])}
        {...props}
      />
    )
  }
)

ToggleGroup.displayName = 'ToggleGroup'
