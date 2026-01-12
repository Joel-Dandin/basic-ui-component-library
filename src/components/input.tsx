import { Input as BaseInput } from '@base-ui/react/input'
import * as React from 'react'
import { cn } from '@/lib/utils'

/**
 * Input component built with Base UI for accessibility
 * Implements Arcadia design system text inputs
 *
 * Features:
 * - Automatic Field integration
 * - Focus visible indicators
 * - Error and validation states
 * - Disabled state support
 *
 * @example
 * ```tsx
 * <Input
 *   type="text"
 *   placeholder="Enter your name"
 *   aria-label="Name"
 * />
 * ```
 */

export interface InputProps extends Omit<
  React.ComponentPropsWithoutRef<typeof BaseInput>,
  'onChange'
> {
  onValueChange?: (value: string) => void
  onChange?: React.ChangeEventHandler<HTMLInputElement>
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', ...props }, ref) => {
    return (
      <BaseInput
        ref={ref}
        type={type}
        className={cn(
          'flex h-10 w-full rounded-md border-2 border-grey-300 bg-brand-white px-3 py-2 text-body-m ring-offset-brand-white',
          'file:border-0 file:bg-transparent file:text-body-s file:font-medium',
          'placeholder:text-grey-500',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'data-invalid:border-error data-invalid:focus-visible:ring-error',
          'data-valid:border-success data-valid:focus-visible:ring-success',
          'dark:border-grey-700 dark:bg-grey-900 dark:ring-offset-grey-900 dark:placeholder:text-grey-400',
          className
        )}
        {...props}
      />
    )
  }
)

Input.displayName = 'Input'

export { Input }
