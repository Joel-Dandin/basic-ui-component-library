import * as React from 'react'
import { Checkbox as BaseCheckbox } from '@base-ui-components/react/checkbox'
import { Check, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface CheckboxProps {
  checked?: boolean | 'indeterminate'
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean | 'indeterminate') => void
  disabled?: boolean
  required?: boolean
  name?: string
  value?: string
  className?: string
  id?: string
}

/**
 * Checkbox component built with Base UI for accessibility
 * Implements Arcadia design system with proper focus and keyboard support
 * 
 * Features:
 * - Keyboard accessible (Space to toggle)
 * - Screen reader support
 * - Focus visible indicators
 * - Indeterminate state support
 * - Smooth animations (respects prefers-reduced-motion)
 * 
 * @example
 * ```tsx
 * <Checkbox 
 *   checked={isChecked} 
 *   onCheckedChange={setIsChecked}
 *   aria-label="Accept terms"
 * />
 * 
 * <Checkbox 
 *   checked="indeterminate"
 *   aria-label="Select all"
 * />
 * ```
 */
const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  (
    {
      checked,
      defaultChecked,
      onCheckedChange,
      disabled,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <BaseCheckbox.Root
        ref={ref}
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className={cn(
          // Base styles
          'group peer h-5 w-5 shrink-0 rounded-xs border-2 transition-all duration-200 ease-in-out',
          // Unchecked state
          'border-grey-400 bg-brand-white dark:bg-grey-900 dark:border-grey-600',
          // Checked state
          'data-[state=checked]:border-brand-accent data-[state=checked]:bg-brand-accent data-[state=checked]:text-brand-white',
          // Indeterminate state
          'data-[state=indeterminate]:border-brand-accent data-[state=indeterminate]:bg-brand-accent data-[state=indeterminate]:text-brand-white',
          // Hover state
          'hover:border-grey-500 dark:hover:border-grey-500 data-[state=checked]:hover:bg-brand-accent/90',
          // Focus styles
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent',
          // Disabled state
          'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      >
        <BaseCheckbox.Indicator
          className={cn(
            'flex items-center justify-center text-current'
          )}
        >
          {checked === 'indeterminate' ? (
            <Minus className="h-3.5 w-3.5" strokeWidth={3} />
          ) : (
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          )}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
    )
  }
)

Checkbox.displayName = 'Checkbox'

export { Checkbox }
