import * as React from 'react'
import { Radio as BaseRadio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import { Circle } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * RadioGroup component built with Base UI for accessibility
 * Provides shared state to a series of radio buttons
 * 
 * Features:
 * - Keyboard accessible (Arrow keys for navigation)
 * - Screen reader support
 * - Focus visible indicators
 * 
 * @example
 * ```tsx
 * <RadioGroup value={value} onValueChange={setValue}>
 *   <RadioGroupItem value="option1" id="r1">
 *     Option 1
 *   </RadioGroupItem>
 *   <RadioGroupItem value="option2" id="r2">
 *     Option 2
 *   </RadioGroupItem>
 * </RadioGroup>
 * ```
 */

export interface RadioGroupProps extends Omit<React.ComponentPropsWithoutRef<typeof BaseRadioGroup>, 'onValueChange'> {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  name?: string
  disabled?: boolean
  required?: boolean
  className?: string
  children: React.ReactNode
}

const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ className, onValueChange, ...props }, ref) => {
    return (
      <BaseRadioGroup
        ref={ref}
        className={cn('grid gap-2', className)}
        onValueChange={(value: unknown) => onValueChange?.(value as string)}
        {...props}
      />
    )
  }
)
RadioGroup.displayName = 'RadioGroup'

export interface RadioGroupItemProps extends Omit<React.ComponentPropsWithoutRef<typeof BaseRadio.Root>, 'value'> {
  value: string
  id?: string
  disabled?: boolean
  className?: string
  children?: React.ReactNode
}

const RadioGroupItem = React.forwardRef<HTMLSpanElement, RadioGroupItemProps>(
  ({ className, children, id, value, ...props }, ref) => {
    return (
      <div className="flex items-center space-x-2">
        <BaseRadio.Root
          ref={ref}
          value={value}
          id={id}
          className={cn(
            // Base styles
            'group peer h-5 w-5 shrink-0 rounded-pill border-2 transition-all duration-200 ease-in-out',
            // Unchecked state
            'border-grey-400 bg-brand-white dark:bg-grey-900 dark:border-grey-600',
            // Checked state
            'data-checked:border-brand-accent data-checked:bg-brand-accent',
            // Hover state
            'hover:border-grey-500 dark:hover:border-grey-500',
            // Focus styles
            'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent',
            // Disabled state
            'disabled:cursor-not-allowed disabled:opacity-50',
            className
          )}
          {...props}
        >
          <BaseRadio.Indicator
            className={cn(
              'flex items-center justify-center text-brand-white'
            )}
          >
            <Circle className="h-2.5 w-2.5 fill-current" />
          </BaseRadio.Indicator>
        </BaseRadio.Root>
        {children && (
          <label
            htmlFor={id}
            className="text-body-m cursor-pointer select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            {children}
          </label>
        )}
      </div>
    )
  }
)
RadioGroupItem.displayName = 'RadioGroupItem'

export { RadioGroup, RadioGroupItem }
