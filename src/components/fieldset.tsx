/**
 * Fieldset Component
 * 
 * A native fieldset element with an easily stylable legend, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Native fieldset semantics
 * - Styled legend
 * - Proper accessibility
 * - WCAG 2.1 AA compliant
 * 
 * @example
 * ```tsx
 * <Fieldset.Root>
 *   <Fieldset.Legend>Personal Information</Fieldset.Legend>
 *   <Field.Root name="firstName">
 *     <Field.Label>First Name</Field.Label>
 *     <Field.Control />
 *   </Field.Root>
 * </Fieldset.Root>
 * ```
 */

import * as React from 'react'
import { Fieldset as BaseFieldset } from '@base-ui/react/fieldset'
import { cn } from '../lib/utils'

// Root
interface FieldsetRootProps extends React.ComponentPropsWithoutRef<typeof BaseFieldset.Root> {
  className?: string
}

const FieldsetRoot = React.forwardRef<HTMLFieldSetElement, FieldsetRootProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseFieldset.Root
        ref={ref}
        className={cn(
          'rounded-lg border border-grey-300 dark:border-grey-700',
          'p-4',
          className
        )}
        {...props}
      />
    )
  }
)

FieldsetRoot.displayName = 'Fieldset.Root'

// Legend
interface FieldsetLegendProps extends React.ComponentPropsWithoutRef<typeof BaseFieldset.Legend> {
  className?: string
}

const FieldsetLegend = React.forwardRef<HTMLDivElement, FieldsetLegendProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseFieldset.Legend
        ref={ref}
        className={cn(
          'mb-4 px-2 text-base font-semibold',
          'text-grey-900 dark:text-grey-100',
          className
        )}
        {...props}
      />
    )
  }
)

FieldsetLegend.displayName = 'Fieldset.Legend'

// Export compound component
export const Fieldset = {
  Root: FieldsetRoot,
  Legend: FieldsetLegend,
}

export type { FieldsetRootProps, FieldsetLegendProps }
