/**
 * Form Component
 * 
 * A native form element with consolidated error handling, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Consolidated error handling
 * - Integration with Field components
 * - Support for Server Functions
 * - Validation modes
 * - WCAG 2.1 AA compliant
 * 
 * @example
 * ```tsx
 * <Form onSubmit={handleSubmit} errors={errors}>
 *   <Field.Root name="email">
 *     <Field.Label>Email</Field.Label>
 *     <Field.Control type="email" />
 *     <Field.Error />
 *   </Field.Root>
 *   <button type="submit">Submit</button>
 * </Form>
 * ```
 */

import * as React from 'react'
import { Form as BaseForm } from '@base-ui/react/form'
import { cn } from '../lib/utils'

export interface FormProps extends React.ComponentPropsWithoutRef<typeof BaseForm> {
  className?: string
}

export const Form = React.forwardRef<HTMLFormElement, FormProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseForm
        ref={ref}
        className={cn('space-y-4', className)}
        {...props}
      />
    )
  }
)

Form.displayName = 'Form'
