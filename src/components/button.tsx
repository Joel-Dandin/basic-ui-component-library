import * as React from 'react'
import { Button as BaseButton } from '@base-ui-components/react/button'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/**
 * Button variants following Arcadia design system
 * - Primary: accent background + white text
 * - Secondary: neutral background + dark text
 * - Tertiary: text link with underline on hover
 */
const buttonVariants = cva(
  // Base styles - common to all variants
  'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-200 ease-in-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-brand-accent text-brand-white hover:brightness-110 active:brightness-95 shadow-elevation1 hover:shadow-elevation2',
        secondary:
          'bg-grey-100 text-brand-black hover:bg-grey-200 active:bg-grey-300 dark:bg-grey-800 dark:text-brand-white dark:hover:bg-grey-700 dark:active:bg-grey-600',
        tertiary:
          'bg-transparent text-brand-accent hover:underline active:opacity-80 dark:text-brand-accent',
      },
      size: {
        sm: 'h-[40px] px-3 py-2 text-body-s',
        md: 'h-[44px] px-6 py-3 text-body-m',
        lg: 'h-[48px] px-8 py-3 text-body-l',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

/**
 * Button component built with Base UI for accessibility
 * Implements Arcadia design system button specifications
 * 
 * @example
 * ```tsx
 * <Button variant="primary" size="md">
 *   Click me
 * </Button>
 * 
 * <Button variant="secondary" disabled>
 *   Disabled
 * </Button>
 * ```
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <BaseButton
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'

export { Button, buttonVariants }
