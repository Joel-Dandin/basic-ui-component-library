/**
 * Combobox Component
 * 
 * An input combined with a list of predefined items to select, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Single and multiple selection
 * - Async search support
 * - Grouped options
 * - Chip display for multiple selections
 * - Virtualization support
 * - WCAG 2.1 AA compliant
 * 
 * @example
 * ```tsx
 * <Combobox.Root items={fruits}>
 *   <Combobox.Input placeholder="Choose a fruit..." />
 *   <Combobox.Trigger>
 *     <Combobox.Icon />
 *   </Combobox.Trigger>
 *   <Combobox.Portal>
 *     <Combobox.Positioner>
 *       <Combobox.Popup>
 *         <Combobox.List>
 *           {(item) => (
 *             <Combobox.Item value={item}>
 *               <Combobox.ItemIndicator />
 *               {item}
 *             </Combobox.Item>
 *           )}
 *         </Combobox.List>
 *       </Combobox.Popup>
 *     </Combobox.Positioner>
 *   </Combobox.Portal>
 * </Combobox.Root>
 * ```
 */

import * as React from 'react'
import { Combobox as BaseCombobox } from '@base-ui/react/combobox'
import { Check, ChevronDown, X } from 'lucide-react'
import { cn } from '../lib/utils'

// Root
interface ComboboxRootProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Root> {}

const ComboboxRoot = React.forwardRef<HTMLDivElement, ComboboxRootProps>(
  (props, _ref) => {
    return <BaseCombobox.Root {...props} />
  }
)

ComboboxRoot.displayName = 'Combobox.Root'

// Value
interface ComboboxValueProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Value> {}

const ComboboxValue = React.forwardRef<HTMLDivElement, ComboboxValueProps>(
  (props, _ref) => {
    return <BaseCombobox.Value {...props} />
  }
)

ComboboxValue.displayName = 'Combobox.Value'

// Input
interface ComboboxInputProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Input> {
  className?: string
}

const ComboboxInput = React.forwardRef<HTMLInputElement, ComboboxInputProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCombobox.Input
        ref={ref}
        className={cn(
          'flex h-10 w-full rounded-md',
          'border border-grey-300 dark:border-grey-700',
          'bg-brand-white dark:bg-grey-900',
          'px-3 py-2 text-sm',
          'text-grey-900 dark:text-grey-100',
          'placeholder:text-grey-500 dark:placeholder:text-grey-400',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent',
          'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
          'transition-colors duration-150',
          className
        )}
        {...props}
      />
    )
  }
)

ComboboxInput.displayName = 'Combobox.Input'

// Trigger
interface ComboboxTriggerProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Trigger> {
  className?: string
}

const ComboboxTrigger = React.forwardRef<HTMLButtonElement, ComboboxTriggerProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCombobox.Trigger
        ref={ref}
        className={cn(
          'inline-flex h-10 items-center justify-center rounded-md',
          'border border-grey-300 dark:border-grey-700',
          'bg-brand-white dark:bg-grey-900',
          'px-3 text-sm',
          'text-grey-900 dark:text-grey-100',
          'hover:bg-grey-100 dark:hover:bg-grey-800',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent',
          'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
          'transition-colors duration-150',
          className
        )}
        {...props}
      />
    )
  }
)

ComboboxTrigger.displayName = 'Combobox.Trigger'

// Icon
interface ComboboxIconProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Icon> {
  className?: string
}

const ComboboxIcon = React.forwardRef<HTMLDivElement, ComboboxIconProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseCombobox.Icon
        ref={ref}
        className={cn('ml-2', className)}
        {...props}
      >
        {children || <ChevronDown className="h-4 w-4" />}
      </BaseCombobox.Icon>
    )
  }
)

ComboboxIcon.displayName = 'Combobox.Icon'

// Clear
interface ComboboxClearProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Clear> {
  className?: string
}

const ComboboxClear = React.forwardRef<HTMLButtonElement, ComboboxClearProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseCombobox.Clear
        ref={ref}
        className={cn(
          'absolute right-2 top-1/2 -translate-y-1/2',
          'inline-flex h-6 w-6 items-center justify-center',
          'rounded-sm opacity-70',
          'text-grey-700 dark:text-grey-300',
          'hover:opacity-100',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent',
          'transition-opacity duration-150',
          className
        )}
        {...props}
      >
        {children || <X className="h-4 w-4" />}
      </BaseCombobox.Clear>
    )
  }
)

ComboboxClear.displayName = 'Combobox.Clear'

// Chips
interface ComboboxChipsProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Chips> {
  className?: string
}

const ComboboxChips = React.forwardRef<HTMLDivElement, ComboboxChipsProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCombobox.Chips
        ref={ref}
        className={cn('flex flex-wrap gap-1 p-1', className)}
        {...props}
      />
    )
  }
)

ComboboxChips.displayName = 'Combobox.Chips'

// Chip
interface ComboboxChipProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Chip> {
  className?: string
}

const ComboboxChip = React.forwardRef<HTMLDivElement, ComboboxChipProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCombobox.Chip
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1 rounded-sm',
          'bg-grey-100 dark:bg-grey-800',
          'px-2 py-1 text-sm',
          'text-grey-900 dark:text-grey-100',
          className
        )}
        {...props}
      />
    )
  }
)

ComboboxChip.displayName = 'Combobox.Chip'

// ChipRemove
interface ComboboxChipRemoveProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.ChipRemove> {
  className?: string
}

const ComboboxChipRemove = React.forwardRef<HTMLButtonElement, ComboboxChipRemoveProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseCombobox.ChipRemove
        ref={ref}
        className={cn(
          'inline-flex h-4 w-4 items-center justify-center',
          'rounded-sm opacity-70',
          'hover:opacity-100',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent',
          className
        )}
        {...props}
      >
        {children || <X className="h-3 w-3" />}
      </BaseCombobox.ChipRemove>
    )
  }
)

ComboboxChipRemove.displayName = 'Combobox.ChipRemove'

// List
interface ComboboxListProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.List> {
  className?: string
}

const ComboboxList = React.forwardRef<HTMLDivElement, ComboboxListProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCombobox.List
        ref={ref}
        className={cn('p-1', className)}
        {...props}
      />
    )
  }
)

ComboboxList.displayName = 'Combobox.List'

// Portal
interface ComboboxPortalProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Portal> {}

const ComboboxPortal = React.forwardRef<HTMLDivElement, ComboboxPortalProps>(
  (props, _ref) => {
    return <BaseCombobox.Portal {...props} />
  }
)

ComboboxPortal.displayName = 'Combobox.Portal'

// Backdrop
interface ComboboxBackdropProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Backdrop> {
  className?: string
}

const ComboboxBackdrop = React.forwardRef<HTMLDivElement, ComboboxBackdropProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCombobox.Backdrop
        ref={ref}
        className={cn('fixed inset-0 z-40', className)}
        {...props}
      />
    )
  }
)

ComboboxBackdrop.displayName = 'Combobox.Backdrop'

// Positioner
interface ComboboxPositionerProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Positioner> {
  className?: string
}

const ComboboxPositioner = React.forwardRef<HTMLDivElement, ComboboxPositionerProps>(
  ({ className, side = 'bottom', align = 'start', sideOffset = 4, ...props }, ref) => {
    return (
      <BaseCombobox.Positioner
        ref={ref}
        side={side}
        align={align}
        sideOffset={sideOffset}
        className={cn('z-50', className)}
        {...props}
      />
    )
  }
)

ComboboxPositioner.displayName = 'Combobox.Positioner'

// Popup
interface ComboboxPopupProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Popup> {
  className?: string
}

const ComboboxPopup = React.forwardRef<HTMLDivElement, ComboboxPopupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCombobox.Popup
        ref={ref}
        className={cn(
          'max-h-[300px] overflow-hidden rounded-lg',
          'border border-grey-300 dark:border-grey-700',
          'bg-brand-white dark:bg-grey-900',
          'shadow-lg',
          'data-[starting-style]:animate-in data-[starting-style]:fade-in-80 data-[starting-style]:zoom-in-95',
          'data-[ending-style]:animate-out data-[ending-style]:fade-out-80 data-[ending-style]:zoom-out-95',
          className
        )}
        {...props}
      />
    )
  }
)

ComboboxPopup.displayName = 'Combobox.Popup'

// Arrow
interface ComboboxArrowProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Arrow> {
  className?: string
}

const ComboboxArrow = React.forwardRef<HTMLDivElement, ComboboxArrowProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCombobox.Arrow
        ref={ref}
        className={cn(
          'fill-brand-white dark:fill-grey-900',
          '[&>path:first-child]:stroke-grey-300 dark:[&>path:first-child]:stroke-grey-700',
          className
        )}
        {...props}
      />
    )
  }
)

ComboboxArrow.displayName = 'Combobox.Arrow'

// Status
interface ComboboxStatusProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Status> {
  className?: string
}

const ComboboxStatus = React.forwardRef<HTMLDivElement, ComboboxStatusProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCombobox.Status
        ref={ref}
        className={cn('px-2 py-1.5 text-sm text-grey-700 dark:text-grey-400', className)}
        {...props}
      />
    )
  }
)

ComboboxStatus.displayName = 'Combobox.Status'

// Empty
interface ComboboxEmptyProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Empty> {
  className?: string
}

const ComboboxEmpty = React.forwardRef<HTMLDivElement, ComboboxEmptyProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCombobox.Empty
        ref={ref}
        className={cn('px-2 py-6 text-center text-sm text-grey-700 dark:text-grey-400', className)}
        {...props}
      />
    )
  }
)

ComboboxEmpty.displayName = 'Combobox.Empty'

// Collection
interface ComboboxCollectionProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Collection> {}

const ComboboxCollection = React.forwardRef<HTMLDivElement, ComboboxCollectionProps>(
  (props, _ref) => {
    return <BaseCombobox.Collection {...props} />
  }
)

ComboboxCollection.displayName = 'Combobox.Collection'

// Row
interface ComboboxRowProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Row> {
  className?: string
}

const ComboboxRow = React.forwardRef<HTMLDivElement, ComboboxRowProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCombobox.Row
        ref={ref}
        className={cn('flex gap-1', className)}
        {...props}
      />
    )
  }
)

ComboboxRow.displayName = 'Combobox.Row'

// Item
interface ComboboxItemProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Item> {
  className?: string
}

const ComboboxItem = React.forwardRef<HTMLDivElement, ComboboxItemProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCombobox.Item
        ref={ref}
        className={cn(
          'relative flex cursor-default select-none items-center',
          'rounded-sm px-2 py-1.5 text-sm',
          'outline-none transition-colors',
          'text-grey-900 dark:text-grey-100',
          'data-[highlighted]:bg-brand-accent data-[highlighted]:text-brand-white',
          'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
          className
        )}
        {...props}
      />
    )
  }
)

ComboboxItem.displayName = 'Combobox.Item'

// ItemIndicator
interface ComboboxItemIndicatorProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.ItemIndicator> {
  className?: string
}

const ComboboxItemIndicator = React.forwardRef<HTMLSpanElement, ComboboxItemIndicatorProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseCombobox.ItemIndicator
        ref={ref}
        className={cn('mr-2 flex h-4 w-4 items-center justify-center', className)}
        {...props}
      >
        {children || <Check className="h-4 w-4" />}
      </BaseCombobox.ItemIndicator>
    )
  }
)

ComboboxItemIndicator.displayName = 'Combobox.ItemIndicator'

// Group
interface ComboboxGroupProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Group> {
  className?: string
}

const ComboboxGroup = React.forwardRef<HTMLDivElement, ComboboxGroupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCombobox.Group
        ref={ref}
        className={cn('py-1', className)}
        {...props}
      />
    )
  }
)

ComboboxGroup.displayName = 'Combobox.Group'

// GroupLabel
interface ComboboxGroupLabelProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.GroupLabel> {
  className?: string
}

const ComboboxGroupLabel = React.forwardRef<HTMLDivElement, ComboboxGroupLabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCombobox.GroupLabel
        ref={ref}
        className={cn(
          'px-2 py-1.5 text-xs font-semibold',
          'text-grey-700 dark:text-grey-400',
          className
        )}
        {...props}
      />
    )
  }
)

ComboboxGroupLabel.displayName = 'Combobox.GroupLabel'

// Separator
interface ComboboxSeparatorProps extends React.ComponentPropsWithoutRef<typeof BaseCombobox.Separator> {
  className?: string
}

const ComboboxSeparator = React.forwardRef<HTMLDivElement, ComboboxSeparatorProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCombobox.Separator
        ref={ref}
        className={cn(
          '-mx-1 my-1 h-px bg-grey-200 dark:bg-grey-800',
          className
        )}
        {...props}
      />
    )
  }
)

ComboboxSeparator.displayName = 'Combobox.Separator'

// Export compound component
export const Combobox = {
  Root: ComboboxRoot,
  Value: ComboboxValue,
  Input: ComboboxInput,
  Trigger: ComboboxTrigger,
  Icon: ComboboxIcon,
  Clear: ComboboxClear,
  Chips: ComboboxChips,
  Chip: ComboboxChip,
  ChipRemove: ComboboxChipRemove,
  List: ComboboxList,
  Portal: ComboboxPortal,
  Backdrop: ComboboxBackdrop,
  Positioner: ComboboxPositioner,
  Popup: ComboboxPopup,
  Arrow: ComboboxArrow,
  Status: ComboboxStatus,
  Empty: ComboboxEmpty,
  Collection: ComboboxCollection,
  Row: ComboboxRow,
  Item: ComboboxItem,
  ItemIndicator: ComboboxItemIndicator,
  Group: ComboboxGroup,
  GroupLabel: ComboboxGroupLabel,
  Separator: ComboboxSeparator,
  useFilter: BaseCombobox.useFilter,
}

export type {
  ComboboxRootProps,
  ComboboxValueProps,
  ComboboxInputProps,
  ComboboxTriggerProps,
  ComboboxIconProps,
  ComboboxClearProps,
  ComboboxChipsProps,
  ComboboxChipProps,
  ComboboxChipRemoveProps,
  ComboboxListProps,
  ComboboxPortalProps,
  ComboboxBackdropProps,
  ComboboxPositionerProps,
  ComboboxPopupProps,
  ComboboxArrowProps,
  ComboboxStatusProps,
  ComboboxEmptyProps,
  ComboboxCollectionProps,
  ComboboxRowProps,
  ComboboxItemProps,
  ComboboxItemIndicatorProps,
  ComboboxGroupProps,
  ComboboxGroupLabelProps,
  ComboboxSeparatorProps,
}
