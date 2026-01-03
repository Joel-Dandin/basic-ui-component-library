/**
 * ContextMenu Component
 * 
 * A menu that appears at the pointer on right click or long press, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Right-click activation
 * - Long press support (touch)
 * - Nested submenus
 * - Radio and checkbox items
 * - Keyboard navigation
 * - WCAG 2.1 AA compliant
 * 
 * @example
 * ```tsx
 * <ContextMenu.Root>
 *   <ContextMenu.Trigger>
 *     Right click here
 *   </ContextMenu.Trigger>
 *   <ContextMenu.Portal>
 *     <ContextMenu.Positioner>
 *       <ContextMenu.Popup>
 *         <ContextMenu.Item>Edit</ContextMenu.Item>
 *         <ContextMenu.Item>Delete</ContextMenu.Item>
 *       </ContextMenu.Popup>
 *     </ContextMenu.Positioner>
 *   </ContextMenu.Portal>
 * </ContextMenu.Root>
 * ```
 */

import * as React from 'react'
import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu'
import { Check, Circle, ChevronRight } from 'lucide-react'
import { cn } from '../lib/utils'

// Root
interface ContextMenuRootProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.Root> {}

const ContextMenuRoot = React.forwardRef<HTMLDivElement, ContextMenuRootProps>(
  (props, _ref) => {
    return <BaseContextMenu.Root {...props} />
  }
)

ContextMenuRoot.displayName = 'ContextMenu.Root'

// Trigger
interface ContextMenuTriggerProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.Trigger> {
  className?: string
}

const ContextMenuTrigger = React.forwardRef<HTMLDivElement, ContextMenuTriggerProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseContextMenu.Trigger
        ref={ref}
        className={cn('cursor-default', className)}
        {...props}
      />
    )
  }
)

ContextMenuTrigger.displayName = 'ContextMenu.Trigger'

// Portal
interface ContextMenuPortalProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.Portal> {}

const ContextMenuPortal = React.forwardRef<HTMLDivElement, ContextMenuPortalProps>(
  (props, _ref) => {
    return <BaseContextMenu.Portal {...props} />
  }
)

ContextMenuPortal.displayName = 'ContextMenu.Portal'

// Backdrop
interface ContextMenuBackdropProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.Backdrop> {
  className?: string
}

const ContextMenuBackdrop = React.forwardRef<HTMLDivElement, ContextMenuBackdropProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseContextMenu.Backdrop
        ref={ref}
        className={cn('fixed inset-0 z-50', className)}
        {...props}
      />
    )
  }
)

ContextMenuBackdrop.displayName = 'ContextMenu.Backdrop'

// Positioner
interface ContextMenuPositionerProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.Positioner> {
  className?: string
}

const ContextMenuPositioner = React.forwardRef<HTMLDivElement, ContextMenuPositionerProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseContextMenu.Positioner
        ref={ref}
        className={cn('z-50', className)}
        {...props}
      />
    )
  }
)

ContextMenuPositioner.displayName = 'ContextMenu.Positioner'

// Popup
interface ContextMenuPopupProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.Popup> {
  className?: string
}

const ContextMenuPopup = React.forwardRef<HTMLDivElement, ContextMenuPopupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseContextMenu.Popup
        ref={ref}
        className={cn(
          'min-w-[200px] overflow-hidden rounded-lg',
          'border border-grey-300 dark:border-grey-700',
          'bg-brand-white dark:bg-grey-900',
          'p-1 shadow-lg',
          'data-[starting-style]:animate-in data-[starting-style]:fade-in-80 data-[starting-style]:zoom-in-95',
          'data-[ending-style]:animate-out data-[ending-style]:fade-out-80 data-[ending-style]:zoom-out-95',
          className
        )}
        {...props}
      />
    )
  }
)

ContextMenuPopup.displayName = 'ContextMenu.Popup'

// Arrow
interface ContextMenuArrowProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.Arrow> {
  className?: string
}

const ContextMenuArrow = React.forwardRef<HTMLDivElement, ContextMenuArrowProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseContextMenu.Arrow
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

ContextMenuArrow.displayName = 'ContextMenu.Arrow'

// Item
interface ContextMenuItemProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.Item> {
  className?: string
  inset?: boolean
}

const ContextMenuItem = React.forwardRef<HTMLDivElement, ContextMenuItemProps>(
  ({ className, inset, ...props }, ref) => {
    return (
      <BaseContextMenu.Item
        ref={ref}
        className={cn(
          'relative flex cursor-default select-none items-center',
          'rounded-sm px-2 py-1.5 text-sm',
          'outline-none transition-colors',
          'text-grey-900 dark:text-grey-100',
          'data-[highlighted]:bg-brand-accent data-[highlighted]:text-brand-white',
          'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
          inset && 'pl-8',
          className
        )}
        {...props}
      />
    )
  }
)

ContextMenuItem.displayName = 'ContextMenu.Item'

// SubmenuRoot
interface ContextMenuSubmenuRootProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.SubmenuRoot> {}

const ContextMenuSubmenuRoot = React.forwardRef<HTMLDivElement, ContextMenuSubmenuRootProps>(
  (props, _ref) => {
    return <BaseContextMenu.SubmenuRoot {...props} />
  }
)

ContextMenuSubmenuRoot.displayName = 'ContextMenu.SubmenuRoot'

// SubmenuTrigger
interface ContextMenuSubmenuTriggerProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.SubmenuTrigger> {
  className?: string
  inset?: boolean
}

const ContextMenuSubmenuTrigger = React.forwardRef<HTMLDivElement, ContextMenuSubmenuTriggerProps>(
  ({ className, inset, children, ...props }, ref) => {
    return (
      <BaseContextMenu.SubmenuTrigger
        ref={ref}
        className={cn(
          'relative flex cursor-default select-none items-center',
          'rounded-sm px-2 py-1.5 text-sm',
          'outline-none transition-colors',
          'text-grey-900 dark:text-grey-100',
          'data-[highlighted]:bg-brand-accent data-[highlighted]:text-brand-white',
          'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
          'data-[popup-open]:bg-grey-100 dark:data-[popup-open]:bg-grey-800',
          inset && 'pl-8',
          className
        )}
        {...props}
      >
        {children}
        <ChevronRight className="ml-auto h-4 w-4" />
      </BaseContextMenu.SubmenuTrigger>
    )
  }
)

ContextMenuSubmenuTrigger.displayName = 'ContextMenu.SubmenuTrigger'

// Group
interface ContextMenuGroupProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.Group> {
  className?: string
}

const ContextMenuGroup = React.forwardRef<HTMLDivElement, ContextMenuGroupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseContextMenu.Group
        ref={ref}
        className={cn('py-1', className)}
        {...props}
      />
    )
  }
)

ContextMenuGroup.displayName = 'ContextMenu.Group'

// GroupLabel
interface ContextMenuGroupLabelProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.GroupLabel> {
  className?: string
  inset?: boolean
}

const ContextMenuGroupLabel = React.forwardRef<HTMLDivElement, ContextMenuGroupLabelProps>(
  ({ className, inset, ...props }, ref) => {
    return (
      <BaseContextMenu.GroupLabel
        ref={ref}
        className={cn(
          'px-2 py-1.5 text-xs font-semibold',
          'text-grey-700 dark:text-grey-400',
          inset && 'pl-8',
          className
        )}
        {...props}
      />
    )
  }
)

ContextMenuGroupLabel.displayName = 'ContextMenu.GroupLabel'

// RadioGroup
interface ContextMenuRadioGroupProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.RadioGroup> {
  className?: string
}

const ContextMenuRadioGroup = React.forwardRef<HTMLDivElement, ContextMenuRadioGroupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseContextMenu.RadioGroup
        ref={ref}
        className={cn('py-1', className)}
        {...props}
      />
    )
  }
)

ContextMenuRadioGroup.displayName = 'ContextMenu.RadioGroup'

// RadioItem
interface ContextMenuRadioItemProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.RadioItem> {
  className?: string
}

const ContextMenuRadioItem = React.forwardRef<HTMLDivElement, ContextMenuRadioItemProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseContextMenu.RadioItem
        ref={ref}
        className={cn(
          'relative flex cursor-default select-none items-center',
          'rounded-sm py-1.5 pl-8 pr-2 text-sm',
          'outline-none transition-colors',
          'text-grey-900 dark:text-grey-100',
          'data-[highlighted]:bg-brand-accent data-[highlighted]:text-brand-white',
          'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
          className
        )}
        {...props}
      >
        <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
          <BaseContextMenu.RadioItemIndicator>
            <Circle className="h-2 w-2 fill-current" />
          </BaseContextMenu.RadioItemIndicator>
        </span>
        {children}
      </BaseContextMenu.RadioItem>
    )
  }
)

ContextMenuRadioItem.displayName = 'ContextMenu.RadioItem'

// CheckboxItem
interface ContextMenuCheckboxItemProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.CheckboxItem> {
  className?: string
}

const ContextMenuCheckboxItem = React.forwardRef<HTMLDivElement, ContextMenuCheckboxItemProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseContextMenu.CheckboxItem
        ref={ref}
        className={cn(
          'relative flex cursor-default select-none items-center',
          'rounded-sm py-1.5 pl-8 pr-2 text-sm',
          'outline-none transition-colors',
          'text-grey-900 dark:text-grey-100',
          'data-[highlighted]:bg-brand-accent data-[highlighted]:text-brand-white',
          'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
          className
        )}
        {...props}
      >
        <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
          <BaseContextMenu.CheckboxItemIndicator>
            <Check className="h-4 w-4" />
          </BaseContextMenu.CheckboxItemIndicator>
        </span>
        {children}
      </BaseContextMenu.CheckboxItem>
    )
  }
)

ContextMenuCheckboxItem.displayName = 'ContextMenu.CheckboxItem'

// Separator
interface ContextMenuSeparatorProps extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.Separator> {
  className?: string
}

const ContextMenuSeparator = React.forwardRef<HTMLDivElement, ContextMenuSeparatorProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseContextMenu.Separator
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

ContextMenuSeparator.displayName = 'ContextMenu.Separator'

// Export compound component
export const ContextMenu = {
  Root: ContextMenuRoot,
  Trigger: ContextMenuTrigger,
  Portal: ContextMenuPortal,
  Backdrop: ContextMenuBackdrop,
  Positioner: ContextMenuPositioner,
  Popup: ContextMenuPopup,
  Arrow: ContextMenuArrow,
  Item: ContextMenuItem,
  SubmenuRoot: ContextMenuSubmenuRoot,
  SubmenuTrigger: ContextMenuSubmenuTrigger,
  Group: ContextMenuGroup,
  GroupLabel: ContextMenuGroupLabel,
  RadioGroup: ContextMenuRadioGroup,
  RadioItem: ContextMenuRadioItem,
  CheckboxItem: ContextMenuCheckboxItem,
  Separator: ContextMenuSeparator,
}

export type {
  ContextMenuRootProps,
  ContextMenuTriggerProps,
  ContextMenuPortalProps,
  ContextMenuBackdropProps,
  ContextMenuPositionerProps,
  ContextMenuPopupProps,
  ContextMenuArrowProps,
  ContextMenuItemProps,
  ContextMenuSubmenuRootProps,
  ContextMenuSubmenuTriggerProps,
  ContextMenuGroupProps,
  ContextMenuGroupLabelProps,
  ContextMenuRadioGroupProps,
  ContextMenuRadioItemProps,
  ContextMenuCheckboxItemProps,
  ContextMenuSeparatorProps,
}
