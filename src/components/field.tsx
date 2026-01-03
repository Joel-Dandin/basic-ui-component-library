/**
 * Field Component
 * 
 * Provides labeling and validation for form controls, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Automatic label association
 * - Built-in validation
 * - Error display
 * - Description text
 * - WCAG 2.1 AA compliant
 * - Validation modes (onSubmit, onChange, onBlur)
 * 
 * @example
 * ```tsx
 * <Field.Root name="email" validate={(value) => value.includes('@') ? null : 'Invalid email'}>
 *   <Field.Label>Email</Field.Label>
 *   <Field.Control type="email" />
 *   <Field.Description>We'll never share your email.</Field.Description>
 *   <Field.Error />
 * </Field.Root>
 * ```
 */

import * as React from 'react'
import { Field as BaseField } from '@base-ui/react/field'
import { cn } from '../lib/utils'

// Root
interface FieldRootProps extends React.ComponentPropsWithoutRef<typeof BaseField.Root> {
  className?: string
}

const FieldRoot = React.forwardRef<HTMLDivElement, FieldRootProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseField.Root
        ref={ref}
        className={cn('space-y-2', className)}
        {...props}
      />
    )
  }
)

FieldRoot.displayName = 'Field.Root'

// Label
interface FieldLabelProps extends React.ComponentPropsWithoutRef<typeof BaseField.Label> {
  className?: string
}

const FieldLabel = React.forwardRef<HTMLLabelElement, FieldLabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseField.Label
        ref={ref}
        className={cn(
          'text-sm font-medium text-grey-900 dark:text-grey-100',
          'data-[disabled]:opacity-50',
          className
        )}
        {...props}
      />
    )
  }
)

FieldLabel.displayName = 'Field.Label'

// Control
interface FieldControlProps extends React.ComponentPropsWithoutRef<typeof BaseField.Control> {
  className?: string
}

const FieldControl = React.forwardRef<HTMLInputElement, FieldControlProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseField.Control
        ref={ref}
        className={cn(
          'w-full px-3 py-2 rounded-md',
          'bg-brand-white dark:bg-grey-900',
          'border border-grey-300 dark:border-grey-700',
          'text-sm text-grey-900 dark:text-grey-100',
          'placeholder:text-grey-500 dark:placeholder:text-grey-400',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent',
          'data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed',
          'data-[invalid]:border-error data-[invalid]:focus-visible:ring-error',
          'transition-colors duration-150',
          className
        )}
        {...props}
      />
    )
  }
)

FieldControl.displayName = 'Field.Control'

// Description
interface FieldDescriptionProps extends React.ComponentPropsWithoutRef<typeof BaseField.Description> {
  className?: string
}

const FieldDescription = React.forwardRef<HTMLParagraphElement, FieldDescriptionProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseField.Description
        ref={ref}
        className={cn(
          'text-xs text-grey-600 dark:text-grey-400',
          'data-[disabled]:opacity-50',
          className
        )}
        {...props}
      />
    )
  }
)

FieldDescription.displayName = 'Field.Description'

// Item
interface FieldItemProps extends React.ComponentPropsWithoutRef<typeof BaseField.Item> {
  className?: string
}

const FieldItem = React.forwardRef<HTMLDivElement, FieldItemProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseField.Item
        ref={ref}
        className={cn('space-y-2', className)}
        {...props}
      />
    )
  }
)

FieldItem.displayName = 'Field.Item'

// Error
interface FieldErrorProps extends React.ComponentPropsWithoutRef<typeof BaseField.Error> {
  className?: string
}

const FieldError = React.forwardRef<HTMLDivElement, FieldErrorProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseField.Error
        ref={ref}
        className={cn(
          'text-xs font-medium text-error',
          className
        )}
        {...props}
      />
    )
  }
)

FieldError.displayName = 'Field.Error'

// Validity
interface FieldValidityProps extends React.ComponentPropsWithoutRef<typeof BaseField.Validity> {}

const FieldValidity: React.FC<FieldValidityProps> = (props) => {
  return <BaseField.Validity {...props} />
}

FieldValidity.displayName = 'Field.Validity'

// Export compound component
export const Field = {
  Root: FieldRoot,
  Label: FieldLabel,
  Control: FieldControl,
  Description: FieldDescription,
  Item: FieldItem,
  Error: FieldError,
  Validity: FieldValidity,
}

export type {
  FieldRootProps,
  FieldLabelProps,
  FieldControlProps,
  FieldDescriptionProps,
  FieldItemProps,
  FieldErrorProps,
  FieldValidityProps,
}
