/**
 * Select Component
 *
 * A dropdown select component following the Arcadia Atelier design system principles.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 *
 * Features:
 * - Single and multiple selection modes
 * - Keyboard navigation (Arrow keys, Home, End, Enter, Space)
 * - Typeahead search
 * - Custom item rendering with icons
 * - WCAG 2.1 AA compliant
 * - Support for item groups and separators
 *
 * @example
 * ```tsx
 * <Select.Root value={value} onValueChange={setValue}>
 *   <Select.Trigger>
 *     <Select.Value placeholder="Select an option" />
 *     <Select.Icon>
 *       <ChevronDown className="w-4 h-4" />
 *     </Select.Icon>
 *   </Select.Trigger>
 *   <Select.Portal>
 *     <Select.Positioner>
 *       <Select.Popup>
 *         <Select.List>
 *           <Select.Item value="option1">
 *             <Select.ItemText>Option 1</Select.ItemText>
 *             <Select.ItemIndicator>
 *               <Check className="w-4 h-4" />
 *             </Select.ItemIndicator>
 *           </Select.Item>
 *         </Select.List>
 *       </Select.Popup>
 *     </Select.Positioner>
 *   </Select.Portal>
 * </Select.Root>
 * ```
 */

import { Select as BaseSelect } from '@base-ui/react/select'
import { Check, ChevronDown } from 'lucide-react'
import * as React from 'react'
import { cn } from '../lib/utils'

// Root
interface SelectRootProps<Value, Multiple extends boolean | undefined = false> extends BaseSelect
  .Root.Props<Value, Multiple> {}

function SelectRoot<Value, Multiple extends boolean | undefined = false>(
  props: SelectRootProps<Value, Multiple>
) {
  return <BaseSelect.Root {...props} />
}

SelectRoot.displayName = 'Select.Root'

// Trigger
interface SelectTriggerProps extends React.ComponentPropsWithoutRef<typeof BaseSelect.Trigger> {
  className?: string
}

const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseSelect.Trigger
        ref={ref}
        className={cn(
          // Base styles
          'inline-flex items-center justify-between gap-2 w-full min-w-[200px]',
          'px-4 py-2.5 rounded-md',
          'bg-brand-white dark:bg-grey-900',
          'border border-grey-300 dark:border-grey-700',
          'text-sm font-medium text-grey-900 dark:text-grey-100',

          // Focus states
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2',
          'dark:focus-visible:ring-offset-grey-900',

          // Hover states
          'hover:border-grey-400 dark:hover:border-grey-600',

          // Active states
          'data-[pressed]:bg-grey-100 dark:data-[pressed]:bg-grey-800',

          // Disabled states
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed',

          // Open state
          'data-[popup-open]:border-brand-accent dark:data-[popup-open]:border-brand-accent',

          // Transitions
          'transition-colors duration-150',

          className
        )}
        {...props}
      >
        {children}
      </BaseSelect.Trigger>
    )
  }
)

SelectTrigger.displayName = 'Select.Trigger'

// Value
interface SelectValueProps extends Omit<
  React.ComponentPropsWithoutRef<typeof BaseSelect.Value>,
  'render' | 'children'
> {
  className?: string
  placeholder?: string
  children?: React.ReactNode | ((value: unknown) => React.ReactNode)
}

const SelectValue = React.forwardRef<HTMLSpanElement, SelectValueProps>(
  ({ className, placeholder, children, ...props }, ref) => {
    return (
      <BaseSelect.Value
        ref={ref}
        className={cn(
          'flex-1 text-left truncate',
          'data-[placeholder]:text-grey-500 dark:data-[placeholder]:text-grey-400',
          className
        )}
        render={(value) => {
          // Show placeholder when no value is selected
          if (value == null && placeholder) {
            return <span>{placeholder}</span>
          }
          // Support function children for custom rendering
          if (typeof children === 'function') {
            return <>{children(value)}</>
          }
          // Default to static children
          return <>{children}</>
        }}
        {...props}
      />
    )
  }
)

SelectValue.displayName = 'Select.Value'

// Icon
interface SelectIconProps extends React.ComponentPropsWithoutRef<typeof BaseSelect.Icon> {
  className?: string
}

const SelectIcon = React.forwardRef<HTMLSpanElement, SelectIconProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseSelect.Icon
        ref={ref}
        className={cn(
          'flex items-center justify-center text-grey-600 dark:text-grey-400',
          'transition-transform duration-200',
          'data-[popup-open]:rotate-180',
          className
        )}
        {...props}
      >
        {children || <ChevronDown className="w-4 h-4" />}
      </BaseSelect.Icon>
    )
  }
)

SelectIcon.displayName = 'Select.Icon'

// Portal
const SelectPortal = BaseSelect.Portal
SelectPortal.displayName = 'Select.Portal'

// Backdrop
interface SelectBackdropProps extends React.ComponentPropsWithoutRef<typeof BaseSelect.Backdrop> {
  className?: string
}

const SelectBackdrop = React.forwardRef<HTMLDivElement, SelectBackdropProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseSelect.Backdrop
        ref={ref}
        className={cn(
          'fixed inset-0 z-40 bg-black/10 dark:bg-black/40',
          'data-[starting-style]:opacity-0 data-[ending-style]:opacity-0',
          'transition-opacity duration-200',
          className
        )}
        {...props}
      />
    )
  }
)

SelectBackdrop.displayName = 'Select.Backdrop'

// Positioner
interface SelectPositionerProps extends React.ComponentPropsWithoutRef<
  typeof BaseSelect.Positioner
> {
  className?: string
}

const SelectPositioner = React.forwardRef<HTMLDivElement, SelectPositionerProps>(
  ({ className, sideOffset = 4, ...props }, ref) => {
    return (
      <BaseSelect.Positioner
        ref={ref}
        sideOffset={sideOffset}
        className={cn('z-50', className)}
        {...props}
      />
    )
  }
)

SelectPositioner.displayName = 'Select.Positioner'

// Popup
interface SelectPopupProps extends React.ComponentPropsWithoutRef<typeof BaseSelect.Popup> {
  className?: string
}

const SelectPopup = React.forwardRef<HTMLDivElement, SelectPopupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseSelect.Popup
        ref={ref}
        className={cn(
          'w-[var(--anchor-width)] min-w-[200px] max-h-[300px]',
          'rounded-md shadow-lg',
          'bg-brand-white dark:bg-grey-900',
          'border border-grey-300 dark:border-grey-700',
          'overflow-hidden',

          // Animation states
          'data-[starting-style]:opacity-0 data-[starting-style]:scale-95',
          'data-[ending-style]:opacity-0 data-[ending-style]:scale-95',
          'transition-all duration-200 origin-[var(--transform-origin)]',

          className
        )}
        {...props}
      />
    )
  }
)

SelectPopup.displayName = 'Select.Popup'

// List
interface SelectListProps extends React.ComponentPropsWithoutRef<typeof BaseSelect.List> {
  className?: string
}

const SelectList = React.forwardRef<HTMLDivElement, SelectListProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseSelect.List
        ref={ref}
        className={cn('p-1 overflow-y-auto max-h-[300px]', className)}
        {...props}
      />
    )
  }
)

SelectList.displayName = 'Select.List'

// Item
interface SelectItemProps extends React.ComponentPropsWithoutRef<typeof BaseSelect.Item> {
  className?: string
}

const SelectItem = React.forwardRef<HTMLDivElement, SelectItemProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseSelect.Item
        ref={ref}
        className={cn(
          'relative flex items-center justify-between gap-2',
          'px-3 py-2 rounded-sm',
          'text-sm text-grey-900 dark:text-grey-100',
          'cursor-pointer select-none outline-none',

          // Hover and highlight states
          'data-[highlighted]:bg-grey-100 dark:data-[highlighted]:bg-grey-800',

          // Selected state
          'data-[selected]:font-medium',

          // Disabled state
          'data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed data-[disabled]:pointer-events-none',

          // Transitions
          'transition-colors duration-100',

          className
        )}
        {...props}
      >
        {children}
      </BaseSelect.Item>
    )
  }
)

SelectItem.displayName = 'Select.Item'

// ItemText
interface SelectItemTextProps extends React.ComponentPropsWithoutRef<typeof BaseSelect.ItemText> {
  className?: string
}

const SelectItemText = React.forwardRef<HTMLDivElement, SelectItemTextProps>(
  ({ className, ...props }, ref) => {
    return <BaseSelect.ItemText ref={ref} className={cn('flex-1 truncate', className)} {...props} />
  }
)

SelectItemText.displayName = 'Select.ItemText'

// ItemIndicator
interface SelectItemIndicatorProps extends React.ComponentPropsWithoutRef<
  typeof BaseSelect.ItemIndicator
> {
  className?: string
}

const SelectItemIndicator = React.forwardRef<HTMLSpanElement, SelectItemIndicatorProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseSelect.ItemIndicator
        ref={ref}
        className={cn('flex items-center justify-center text-brand-accent', className)}
        {...props}
      >
        {children || <Check className="w-4 h-4" />}
      </BaseSelect.ItemIndicator>
    )
  }
)

SelectItemIndicator.displayName = 'Select.ItemIndicator'

// Group
interface SelectGroupProps extends React.ComponentPropsWithoutRef<typeof BaseSelect.Group> {
  className?: string
}

const SelectGroup = React.forwardRef<HTMLDivElement, SelectGroupProps>(
  ({ className, ...props }, ref) => {
    return <BaseSelect.Group ref={ref} className={cn('py-1', className)} {...props} />
  }
)

SelectGroup.displayName = 'Select.Group'

// GroupLabel
interface SelectGroupLabelProps extends React.ComponentPropsWithoutRef<
  typeof BaseSelect.GroupLabel
> {
  className?: string
}

const SelectGroupLabel = React.forwardRef<HTMLDivElement, SelectGroupLabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseSelect.GroupLabel
        ref={ref}
        className={cn(
          'px-3 py-1.5',
          'text-xs font-semibold text-grey-600 dark:text-grey-400',
          'uppercase tracking-wide',
          className
        )}
        {...props}
      />
    )
  }
)

SelectGroupLabel.displayName = 'Select.GroupLabel'

// Separator
interface SelectSeparatorProps extends React.ComponentPropsWithoutRef<typeof BaseSelect.Separator> {
  className?: string
}

const SelectSeparator = React.forwardRef<HTMLDivElement, SelectSeparatorProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseSelect.Separator
        ref={ref}
        className={cn('my-1 h-px bg-grey-200 dark:bg-grey-700', className)}
        {...props}
      />
    )
  }
)

SelectSeparator.displayName = 'Select.Separator'

// Export compound component
export const Select = {
  Root: SelectRoot,
  Trigger: SelectTrigger,
  Value: SelectValue,
  Icon: SelectIcon,
  Portal: SelectPortal,
  Backdrop: SelectBackdrop,
  Positioner: SelectPositioner,
  Popup: SelectPopup,
  List: SelectList,
  Item: SelectItem,
  ItemText: SelectItemText,
  ItemIndicator: SelectItemIndicator,
  Group: SelectGroup,
  GroupLabel: SelectGroupLabel,
  Separator: SelectSeparator,
}

export type {
  SelectRootProps,
  SelectTriggerProps,
  SelectValueProps,
  SelectIconProps,
  SelectBackdropProps,
  SelectPositionerProps,
  SelectPopupProps,
  SelectListProps,
  SelectItemProps,
  SelectItemTextProps,
  SelectItemIndicatorProps,
  SelectGroupProps,
  SelectGroupLabelProps,
  SelectSeparatorProps,
}
