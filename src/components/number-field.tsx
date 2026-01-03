/**
 * NumberField Component
 * 
 * A numeric input with increment/decrement buttons and scrub area, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Increment/decrement buttons
 * - Scrub area for drag-to-change
 * - Keyboard navigation (Arrow keys, Page Up/Down, Home, End)
 * - Min/max constraints
 * - Step increments (small, regular, large)
 * - Number formatting (locale-aware)
 * - WCAG 2.1 AA compliant
 * 
 * @example
 * ```tsx
 * <NumberField.Root defaultValue={0} min={0} max={100}>
 *   <NumberField.ScrubArea>
 *     Amount
 *     <NumberField.ScrubAreaCursor />
 *   </NumberField.ScrubArea>
 *   <NumberField.Group>
 *     <NumberField.Decrement>-</NumberField.Decrement>
 *     <NumberField.Input />
 *     <NumberField.Increment>+</NumberField.Increment>
 *   </NumberField.Group>
 * </NumberField.Root>
 * ```
 */

import * as React from 'react'
import { NumberField as BaseNumberField } from '@base-ui/react/number-field'
import { cn } from '../lib/utils'
import { Minus, Plus } from 'lucide-react'

// Root
interface NumberFieldRootProps extends React.ComponentPropsWithoutRef<typeof BaseNumberField.Root> {
  className?: string
}

const NumberFieldRoot = React.forwardRef<HTMLDivElement, NumberFieldRootProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseNumberField.Root
        ref={ref}
        className={cn('w-full', className)}
        {...props}
      />
    )
  }
)

NumberFieldRoot.displayName = 'NumberField.Root'

// ScrubArea
interface NumberFieldScrubAreaProps extends React.ComponentPropsWithoutRef<typeof BaseNumberField.ScrubArea> {
  className?: string
}

const NumberFieldScrubArea = React.forwardRef<HTMLSpanElement, NumberFieldScrubAreaProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseNumberField.ScrubArea
        ref={ref}
        className={cn(
          'inline-block mb-1',
          'text-sm font-medium text-grey-900 dark:text-grey-100',
          'cursor-ew-resize',
          'select-none',
          'data-[scrubbing]:cursor-grabbing',
          className
        )}
        {...props}
      />
    )
  }
)

NumberFieldScrubArea.displayName = 'NumberField.ScrubArea'

// ScrubAreaCursor
interface NumberFieldScrubAreaCursorProps extends React.ComponentPropsWithoutRef<typeof BaseNumberField.ScrubAreaCursor> {
  className?: string
}

const NumberFieldScrubAreaCursor = React.forwardRef<HTMLSpanElement, NumberFieldScrubAreaCursorProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseNumberField.ScrubAreaCursor
        ref={ref}
        className={cn(
          'pointer-events-none fixed',
          'w-4 h-4',
          'bg-brand-accent rounded-full',
          'shadow-md',
          className
        )}
        {...props}
      />
    )
  }
)

NumberFieldScrubAreaCursor.displayName = 'NumberField.ScrubAreaCursor'

// Group
interface NumberFieldGroupProps extends React.ComponentPropsWithoutRef<typeof BaseNumberField.Group> {
  className?: string
}

const NumberFieldGroup = React.forwardRef<HTMLDivElement, NumberFieldGroupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseNumberField.Group
        ref={ref}
        className={cn(
          'inline-flex items-stretch',
          'border border-grey-300 dark:border-grey-700 rounded-md',
          'overflow-hidden',
          'focus-within:ring-2 focus-within:ring-brand-accent focus-within:ring-offset-2',
          'dark:focus-within:ring-offset-grey-900',
          'data-[disabled]:opacity-50',
          'transition-shadow duration-150',
          className
        )}
        {...props}
      />
    )
  }
)

NumberFieldGroup.displayName = 'NumberField.Group'

// Decrement
interface NumberFieldDecrementProps extends React.ComponentPropsWithoutRef<typeof BaseNumberField.Decrement> {
  className?: string
}

const NumberFieldDecrement = React.forwardRef<HTMLButtonElement, NumberFieldDecrementProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseNumberField.Decrement
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center',
          'w-9 px-2',
          'bg-grey-100 dark:bg-grey-800',
          'text-grey-700 dark:text-grey-300',
          'hover:bg-grey-200 dark:hover:bg-grey-700',
          'active:bg-grey-300 dark:active:bg-grey-600',
          'focus-visible:outline-none',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'transition-colors duration-100',
          className
        )}
        {...props}
      >
        {children || <Minus className="w-4 h-4" />}
      </BaseNumberField.Decrement>
    )
  }
)

NumberFieldDecrement.displayName = 'NumberField.Decrement'

// Input
interface NumberFieldInputProps extends React.ComponentPropsWithoutRef<typeof BaseNumberField.Input> {
  className?: string
}

const NumberFieldInput = React.forwardRef<HTMLInputElement, NumberFieldInputProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseNumberField.Input
        ref={ref}
        className={cn(
          'flex-1 min-w-0',
          'px-3 py-2',
          'bg-brand-white dark:bg-grey-900',
          'text-sm text-grey-900 dark:text-grey-100',
          'text-center',
          'border-none outline-none',
          'placeholder:text-grey-500 dark:placeholder:text-grey-400',
          '[appearance:textfield]',
          '[&::-webkit-outer-spin-button]:appearance-none',
          '[&::-webkit-inner-spin-button]:appearance-none',
          className
        )}
        {...props}
      />
    )
  }
)

NumberFieldInput.displayName = 'NumberField.Input'

// Increment
interface NumberFieldIncrementProps extends React.ComponentPropsWithoutRef<typeof BaseNumberField.Increment> {
  className?: string
}

const NumberFieldIncrement = React.forwardRef<HTMLButtonElement, NumberFieldIncrementProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseNumberField.Increment
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center',
          'w-9 px-2',
          'bg-grey-100 dark:bg-grey-800',
          'text-grey-700 dark:text-grey-300',
          'hover:bg-grey-200 dark:hover:bg-grey-700',
          'active:bg-grey-300 dark:active:bg-grey-600',
          'focus-visible:outline-none',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'transition-colors duration-100',
          className
        )}
        {...props}
      >
        {children || <Plus className="w-4 h-4" />}
      </BaseNumberField.Increment>
    )
  }
)

NumberFieldIncrement.displayName = 'NumberField.Increment'

// Export compound component
export const NumberField = {
  Root: NumberFieldRoot,
  ScrubArea: NumberFieldScrubArea,
  ScrubAreaCursor: NumberFieldScrubAreaCursor,
  Group: NumberFieldGroup,
  Decrement: NumberFieldDecrement,
  Input: NumberFieldInput,
  Increment: NumberFieldIncrement,
}

export type {
  NumberFieldRootProps,
  NumberFieldScrubAreaProps,
  NumberFieldScrubAreaCursorProps,
  NumberFieldGroupProps,
  NumberFieldDecrementProps,
  NumberFieldInputProps,
  NumberFieldIncrementProps,
}
