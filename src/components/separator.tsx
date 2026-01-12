import { Separator as BaseSeparator } from '@base-ui/react/separator'
import * as React from 'react'
import { cn } from '@/lib/utils'

/**
 * Separator component built with Base UI for accessibility
 * Implements Arcadia design system dividers
 *
 * Features:
 * - Screen reader accessible
 * - Horizontal and vertical orientations
 * - Decorative or semantic (default)
 *
 * @example
 * ```tsx
 * <Separator />
 * <Separator orientation="vertical" />
 * <Separator decorative />
 * ```
 */

export interface SeparatorProps extends Omit<
  React.ComponentPropsWithoutRef<typeof BaseSeparator>,
  'orientation'
> {
  orientation?: 'horizontal' | 'vertical'
  className?: string
}

const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  ({ className, orientation = 'horizontal', ...props }, ref) => (
    <BaseSeparator
      ref={ref}
      orientation={orientation}
      className={cn(
        'shrink-0 bg-grey-300 dark:bg-grey-700',
        orientation === 'horizontal' ? 'h-[1px] w-full' : 'h-full w-[1px]',
        className
      )}
      {...props}
    />
  )
)

Separator.displayName = 'Separator'

export { Separator }
