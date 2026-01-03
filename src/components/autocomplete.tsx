/**
 * Autocomplete Component
 * 
 * An input that suggests options as you type, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Async search support
 * - Inline autocomplete
 * - Grouped options
 * - Fuzzy matching
 * - Virtualization support
 * - WCAG 2.1 AA compliant
 * 
 * @example
 * ```tsx
 * <Autocomplete.Root items={tags}>
 *   <Autocomplete.Input placeholder="Search tags..." />
 *   <Autocomplete.Portal>
 *     <Autocomplete.Positioner>
 *       <Autocomplete.Popup>
 *         <Autocomplete.List>
 *           {(item) => (
 *             <Autocomplete.Item value={item}>
 *               {item}
 *             </Autocomplete.Item>
 *           )}
 *         </Autocomplete.List>
 *       </Autocomplete.Popup>
 *     </Autocomplete.Positioner>
 *   </Autocomplete.Portal>
 * </Autocomplete.Root>
 * ```
 */

import * as React from 'react'
import { Autocomplete as BaseAutocomplete } from '@base-ui/react/autocomplete'
import { ChevronDown, X } from 'lucide-react'
import { cn } from '../lib/utils'

// Root
interface AutocompleteRootProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Root> {}

const AutocompleteRoot = React.forwardRef<HTMLDivElement, AutocompleteRootProps>(
  (props, _ref) => {
    return <BaseAutocomplete.Root {...props} />
  }
)

AutocompleteRoot.displayName = 'Autocomplete.Root'

// Value
interface AutocompleteValueProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Value> {}

const AutocompleteValue = React.forwardRef<HTMLDivElement, AutocompleteValueProps>(
  (props, _ref) => {
    return <BaseAutocomplete.Value {...props} />
  }
)

AutocompleteValue.displayName = 'Autocomplete.Value'

// Input
interface AutocompleteInputProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Input> {
  className?: string
}

const AutocompleteInput = React.forwardRef<HTMLInputElement, AutocompleteInputProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAutocomplete.Input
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

AutocompleteInput.displayName = 'Autocomplete.Input'

// Trigger
interface AutocompleteTriggerProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Trigger> {
  className?: string
}

const AutocompleteTrigger = React.forwardRef<HTMLButtonElement, AutocompleteTriggerProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAutocomplete.Trigger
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

AutocompleteTrigger.displayName = 'Autocomplete.Trigger'

// Icon
interface AutocompleteIconProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Icon> {
  className?: string
}

const AutocompleteIcon = React.forwardRef<HTMLDivElement, AutocompleteIconProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseAutocomplete.Icon
        ref={ref}
        className={cn('ml-2', className)}
        {...props}
      >
        {children || <ChevronDown className="h-4 w-4" />}
      </BaseAutocomplete.Icon>
    )
  }
)

AutocompleteIcon.displayName = 'Autocomplete.Icon'

// Clear
interface AutocompleteClearProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Clear> {
  className?: string
}

const AutocompleteClear = React.forwardRef<HTMLButtonElement, AutocompleteClearProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseAutocomplete.Clear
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
      </BaseAutocomplete.Clear>
    )
  }
)

AutocompleteClear.displayName = 'Autocomplete.Clear'

// List
interface AutocompleteListProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.List> {
  className?: string
}

const AutocompleteList = React.forwardRef<HTMLDivElement, AutocompleteListProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAutocomplete.List
        ref={ref}
        className={cn('p-1', className)}
        {...props}
      />
    )
  }
)

AutocompleteList.displayName = 'Autocomplete.List'

// Portal
interface AutocompletePortalProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Portal> {}

const AutocompletePortal = React.forwardRef<HTMLDivElement, AutocompletePortalProps>(
  (props, _ref) => {
    return <BaseAutocomplete.Portal {...props} />
  }
)

AutocompletePortal.displayName = 'Autocomplete.Portal'

// Backdrop
interface AutocompleteBackdropProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Backdrop> {
  className?: string
}

const AutocompleteBackdrop = React.forwardRef<HTMLDivElement, AutocompleteBackdropProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAutocomplete.Backdrop
        ref={ref}
        className={cn('fixed inset-0 z-40', className)}
        {...props}
      />
    )
  }
)

AutocompleteBackdrop.displayName = 'Autocomplete.Backdrop'

// Positioner
interface AutocompletePositionerProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Positioner> {
  className?: string
}

const AutocompletePositioner = React.forwardRef<HTMLDivElement, AutocompletePositionerProps>(
  ({ className, side = 'bottom', align = 'start', sideOffset = 4, ...props }, ref) => {
    return (
      <BaseAutocomplete.Positioner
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

AutocompletePositioner.displayName = 'Autocomplete.Positioner'

// Popup
interface AutocompletePopupProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Popup> {
  className?: string
}

const AutocompletePopup = React.forwardRef<HTMLDivElement, AutocompletePopupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAutocomplete.Popup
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

AutocompletePopup.displayName = 'Autocomplete.Popup'

// Arrow
interface AutocompleteArrowProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Arrow> {
  className?: string
}

const AutocompleteArrow = React.forwardRef<HTMLDivElement, AutocompleteArrowProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAutocomplete.Arrow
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

AutocompleteArrow.displayName = 'Autocomplete.Arrow'

// Status
interface AutocompleteStatusProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Status> {
  className?: string
}

const AutocompleteStatus = React.forwardRef<HTMLDivElement, AutocompleteStatusProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAutocomplete.Status
        ref={ref}
        className={cn('px-2 py-1.5 text-sm text-grey-700 dark:text-grey-400', className)}
        {...props}
      />
    )
  }
)

AutocompleteStatus.displayName = 'Autocomplete.Status'

// Empty
interface AutocompleteEmptyProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Empty> {
  className?: string
}

const AutocompleteEmpty = React.forwardRef<HTMLDivElement, AutocompleteEmptyProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAutocomplete.Empty
        ref={ref}
        className={cn('px-2 py-6 text-center text-sm text-grey-700 dark:text-grey-400', className)}
        {...props}
      />
    )
  }
)

AutocompleteEmpty.displayName = 'Autocomplete.Empty'

// Collection
interface AutocompleteCollectionProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Collection> {}

const AutocompleteCollection = React.forwardRef<HTMLDivElement, AutocompleteCollectionProps>(
  (props, _ref) => {
    return <BaseAutocomplete.Collection {...props} />
  }
)

AutocompleteCollection.displayName = 'Autocomplete.Collection'

// Row
interface AutocompleteRowProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Row> {
  className?: string
}

const AutocompleteRow = React.forwardRef<HTMLDivElement, AutocompleteRowProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAutocomplete.Row
        ref={ref}
        className={cn('flex gap-1', className)}
        {...props}
      />
    )
  }
)

AutocompleteRow.displayName = 'Autocomplete.Row'

// Item
interface AutocompleteItemProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Item> {
  className?: string
}

const AutocompleteItem = React.forwardRef<HTMLDivElement, AutocompleteItemProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAutocomplete.Item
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

AutocompleteItem.displayName = 'Autocomplete.Item'

// Group
interface AutocompleteGroupProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Group> {
  className?: string
}

const AutocompleteGroup = React.forwardRef<HTMLDivElement, AutocompleteGroupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAutocomplete.Group
        ref={ref}
        className={cn('py-1', className)}
        {...props}
      />
    )
  }
)

AutocompleteGroup.displayName = 'Autocomplete.Group'

// GroupLabel
interface AutocompleteGroupLabelProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.GroupLabel> {
  className?: string
}

const AutocompleteGroupLabel = React.forwardRef<HTMLDivElement, AutocompleteGroupLabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAutocomplete.GroupLabel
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

AutocompleteGroupLabel.displayName = 'Autocomplete.GroupLabel'

// Separator
interface AutocompleteSeparatorProps extends React.ComponentPropsWithoutRef<typeof BaseAutocomplete.Separator> {
  className?: string
}

const AutocompleteSeparator = React.forwardRef<HTMLDivElement, AutocompleteSeparatorProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAutocomplete.Separator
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

AutocompleteSeparator.displayName = 'Autocomplete.Separator'

// Export compound component
export const Autocomplete = {
  Root: AutocompleteRoot,
  Value: AutocompleteValue,
  Input: AutocompleteInput,
  Trigger: AutocompleteTrigger,
  Icon: AutocompleteIcon,
  Clear: AutocompleteClear,
  List: AutocompleteList,
  Portal: AutocompletePortal,
  Backdrop: AutocompleteBackdrop,
  Positioner: AutocompletePositioner,
  Popup: AutocompletePopup,
  Arrow: AutocompleteArrow,
  Status: AutocompleteStatus,
  Empty: AutocompleteEmpty,
  Collection: AutocompleteCollection,
  Row: AutocompleteRow,
  Item: AutocompleteItem,
  Group: AutocompleteGroup,
  GroupLabel: AutocompleteGroupLabel,
  Separator: AutocompleteSeparator,
  useFilter: BaseAutocomplete.useFilter,
}

export type {
  AutocompleteRootProps,
  AutocompleteValueProps,
  AutocompleteInputProps,
  AutocompleteTriggerProps,
  AutocompleteIconProps,
  AutocompleteClearProps,
  AutocompleteListProps,
  AutocompletePortalProps,
  AutocompleteBackdropProps,
  AutocompletePositionerProps,
  AutocompletePopupProps,
  AutocompleteArrowProps,
  AutocompleteStatusProps,
  AutocompleteEmptyProps,
  AutocompleteCollectionProps,
  AutocompleteRowProps,
  AutocompleteItemProps,
  AutocompleteGroupProps,
  AutocompleteGroupLabelProps,
  AutocompleteSeparatorProps,
}
