import { Switch as BaseSwitch } from '@base-ui/react/switch'
import * as React from 'react'
import { cn } from '@/lib/utils'

export interface SwitchProps extends Omit<
  React.ComponentPropsWithoutRef<typeof BaseSwitch.Root>,
  'checked' | 'onCheckedChange'
> {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  required?: boolean
  name?: string
  value?: string
  className?: string
  id?: string
}

/**
 * Switch component built with Base UI for accessibility
 * Implements Arcadia design system with focus on accessible interactions
 *
 * Features:
 * - Keyboard accessible (Space/Enter to toggle)
 * - Screen reader support
 * - Focus visible indicators
 * - Smooth animations (respects prefers-reduced-motion)
 *
 * @example
 * ```tsx
 * <Switch
 *   checked={enabled}
 *   onCheckedChange={setEnabled}
 *   aria-label="Enable notifications"
 * />
 * ```
 */
const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({ checked, defaultChecked, onCheckedChange, disabled, className, ...props }, ref) => {
    return (
      <BaseSwitch.Root
        ref={ref}
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className={cn(
          // Base styles
          'group relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-pill border-2 border-transparent transition-colors duration-200 ease-in-out',
          // Focus styles
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent',
          // Unchecked state
          'bg-grey-300 dark:bg-grey-700',
          // Checked state - try both possible selectors
          'data-[checked]:bg-brand-accent',
          'data-[state=checked]:bg-brand-accent',
          // Disabled state
          'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      >
        <BaseSwitch.Thumb
          className={cn(
            // Base thumb styles
            'pointer-events-none block h-5 w-5 rounded-pill bg-brand-white shadow-elevation1 ring-0 transition-transform duration-200 ease-in-out',
            // Unchecked position
            'translate-x-0',
            // Checked position - try both possible selectors
            'data-[checked]:translate-x-5',
            'group-data-[checked]:translate-x-5'
          )}
        />
      </BaseSwitch.Root>
    )
  }
)

Switch.displayName = 'Switch'

export { Switch }
