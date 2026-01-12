/**
 * CheckboxGroup Component
 *
 * Provides shared state to a series of checkboxes, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 *
 * Features:
 * - Controlled and uncontrolled modes
 * - Parent checkbox support
 * - Nested groups
 * - WCAG 2.1 AA compliant
 * - Proper ARIA attributes
 *
 * @example
 * ```tsx
 * <CheckboxGroup value={values} onValueChange={setValues}>
 *   <Checkbox.Root value="apple">
 *     <Checkbox.Indicator />
 *     Apple
 *   </Checkbox.Root>
 *   <Checkbox.Root value="banana">
 *     <Checkbox.Indicator />
 *     Banana
 *   </Checkbox.Root>
 * </CheckboxGroup>
 * ```
 */

import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group'
import * as React from 'react'
import { cn } from '../lib/utils'

export interface CheckboxGroupProps extends Omit<
  React.ComponentPropsWithoutRef<typeof BaseCheckboxGroup>,
  'onValueChange'
> {
  className?: string
  onValueChange?: (value: string[]) => void
}

export const CheckboxGroup = React.forwardRef<HTMLDivElement, CheckboxGroupProps>(
  ({ className, onValueChange, ...props }, ref) => {
    return (
      <BaseCheckboxGroup
        ref={ref}
        className={cn('flex flex-col gap-2', className)}
        onValueChange={(value: unknown) => onValueChange?.(value as string[])}
        {...props}
      />
    )
  }
)

CheckboxGroup.displayName = 'CheckboxGroup'
