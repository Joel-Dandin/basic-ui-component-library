/**
 * Toggle Component
 * 
 * A two-state button that can be on or off, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Controlled and uncontrolled modes
 * - Keyboard navigation (Space, Enter to toggle)
 * - Clear visual pressed state
 * - WCAG 2.1 AA compliant
 * - Proper ARIA attributes (aria-pressed)
 * 
 * @example
 * ```tsx
 * <Toggle pressed={isEnabled} onPressedChange={setIsEnabled}>
 *   <Bold className="w-4 h-4" />
 * </Toggle>
 * ```
 */

import * as React from 'react'
import { Toggle as BaseToggle } from '@base-ui/react/toggle'
import { cn } from '../lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'

const toggleVariants = cva(
  [
    // Base styles
    'inline-flex items-center justify-center gap-2',
    'rounded-md',
    'text-sm font-medium',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2',
    'dark:focus-visible:ring-offset-grey-900',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'transition-colors duration-150',
  ],
  {
    variants: {
      variant: {
        default: [
          'bg-transparent hover:bg-grey-100 dark:hover:bg-grey-800',
          'text-grey-700 dark:text-grey-300',
          'data-[state=on]:bg-grey-200 dark:data-[state=on]:bg-grey-700',
          'data-[state=on]:text-grey-900 dark:data-[state=on]:text-grey-100',
        ],
        outline: [
          'border border-grey-300 dark:border-grey-700',
          'bg-transparent hover:bg-grey-100 dark:hover:bg-grey-800',
          'text-grey-900 dark:text-grey-100',
          'data-[state=on]:bg-brand-accent data-[state=on]:text-brand-white',
          'data-[state=on]:border-brand-accent',
        ],
        accent: [
          'bg-grey-100 dark:bg-grey-800',
          'text-grey-900 dark:text-grey-100',
          'hover:bg-grey-200 dark:hover:bg-grey-700',
          'data-[state=on]:bg-brand-accent data-[state=on]:text-brand-white',
        ],
      },
      size: {
        sm: 'h-8 px-2.5',
        md: 'h-9 px-3',
        lg: 'h-10 px-4',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

export interface ToggleProps
  extends React.ComponentPropsWithoutRef<typeof BaseToggle>,
    VariantProps<typeof toggleVariants> {}

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <BaseToggle
        ref={ref}
        className={cn(toggleVariants({ variant, size }), className)}
        {...props}
      />
    )
  }
)

Toggle.displayName = 'Toggle'
