/**
 * Menu Component
 * 
 * A dropdown menu with keyboard navigation, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Keyboard navigation (Arrow keys, Home, End, Enter, Space)
 * - Checkbox and radio items
 * - Nested submenus
 * - Item grouping with labels
 * - WCAG 2.1 AA compliant
 * - Focus management
 * 
 * @example
 * ```tsx
 * <Menu.Root>
 *   <Menu.Trigger>Actions</Menu.Trigger>
 *   <Menu.Portal>
 *     <Menu.Positioner>
 *       <Menu.Popup>
 *         <Menu.Item>Edit</Menu.Item>
 *         <Menu.Item>Duplicate</Menu.Item>
 *         <Menu.Separator />
 *         <Menu.Item>Delete</Menu.Item>
 *       </Menu.Popup>
 *     </Menu.Positioner>
 *   </Menu.Portal>
 * </Menu.Root>
 * ```
 */

import * as React from 'react'
import { Menu as BaseMenu } from '@base-ui/react/menu'
import { cn } from '../lib/utils'
import { Check, ChevronRight, Circle } from 'lucide-react'

// Root
interface MenuRootProps extends BaseMenu.Root.Props {}

const MenuRoot: React.FC<MenuRootProps> = (props) => {
  return <BaseMenu.Root {...props} />
}

MenuRoot.displayName = 'Menu.Root'

// Trigger
interface MenuTriggerProps extends React.ComponentPropsWithoutRef<typeof BaseMenu.Trigger> {
  className?: string
}

const MenuTrigger = React.forwardRef<HTMLButtonElement, MenuTriggerProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseMenu.Trigger
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2',
          'dark:focus-visible:ring-offset-grey-900',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'transition-colors duration-150',
          className
        )}
        {...props}
      />
    )
  }
)

MenuTrigger.displayName = 'Menu.Trigger'

// Portal
const MenuPortal = BaseMenu.Portal
MenuPortal.displayName = 'Menu.Portal'

// Backdrop
interface MenuBackdropProps extends React.ComponentPropsWithoutRef<typeof BaseMenu.Backdrop> {
  className?: string
}

const MenuBackdrop = React.forwardRef<HTMLDivElement, MenuBackdropProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseMenu.Backdrop
        ref={ref}
        className={cn(
          'fixed inset-0 z-40 bg-black/10 dark:bg-black/30',
          'data-[starting-style]:opacity-0 data-[ending-style]:opacity-0',
          'transition-opacity duration-200',
          className
        )}
        {...props}
      />
    )
  }
)

MenuBackdrop.displayName = 'Menu.Backdrop'

// Positioner
interface MenuPositionerProps extends React.ComponentPropsWithoutRef<typeof BaseMenu.Positioner> {
  className?: string
}

const MenuPositioner = React.forwardRef<HTMLDivElement, MenuPositionerProps>(
  ({ className, sideOffset = 4, ...props }, ref) => {
    return (
      <BaseMenu.Positioner
        ref={ref}
        sideOffset={sideOffset}
        className={cn('z-50', className)}
        {...props}
      />
    )
  }
)

MenuPositioner.displayName = 'Menu.Positioner'

// Popup
interface MenuPopupProps extends React.ComponentPropsWithoutRef<typeof BaseMenu.Popup> {
  className?: string
}

const MenuPopup = React.forwardRef<HTMLDivElement, MenuPopupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseMenu.Popup
        ref={ref}
        className={cn(
          'min-w-[200px] max-h-[400px] overflow-y-auto',
          'rounded-md shadow-lg',
          'bg-brand-white dark:bg-grey-900',
          'border border-grey-300 dark:border-grey-700',
          'p-1',
          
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

MenuPopup.displayName = 'Menu.Popup'

// Item
interface MenuItemProps extends React.ComponentPropsWithoutRef<typeof BaseMenu.Item> {
  className?: string
}

const MenuItem = React.forwardRef<HTMLDivElement, MenuItemProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseMenu.Item
        ref={ref}
        className={cn(
          'relative flex items-center gap-2',
          'px-3 py-2 rounded-sm',
          'text-sm text-grey-900 dark:text-grey-100',
          'cursor-pointer select-none outline-none',
          
          // Hover and highlight states
          'data-[highlighted]:bg-grey-100 dark:data-[highlighted]:bg-grey-800',
          
          // Disabled state
          'data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed data-[disabled]:pointer-events-none',
          
          // Transitions
          'transition-colors duration-100',
          
          className
        )}
        {...props}
      />
    )
  }
)

MenuItem.displayName = 'Menu.Item'

// CheckboxItem
interface MenuCheckboxItemProps extends React.ComponentPropsWithoutRef<typeof BaseMenu.CheckboxItem> {
  className?: string
}

const MenuCheckboxItem = React.forwardRef<HTMLDivElement, MenuCheckboxItemProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseMenu.CheckboxItem
        ref={ref}
        className={cn(
          'relative flex items-center gap-2',
          'pl-8 pr-3 py-2 rounded-sm',
          'text-sm text-grey-900 dark:text-grey-100',
          'cursor-pointer select-none outline-none',
          'data-[highlighted]:bg-grey-100 dark:data-[highlighted]:bg-grey-800',
          'data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed data-[disabled]:pointer-events-none',
          'transition-colors duration-100',
          className
        )}
        {...props}
      >
        <BaseMenu.CheckboxItemIndicator
          className="absolute left-2 inline-flex items-center justify-center"
        >
          <Check className="w-4 h-4 text-brand-accent" />
        </BaseMenu.CheckboxItemIndicator>
        {children}
      </BaseMenu.CheckboxItem>
    )
  }
)

MenuCheckboxItem.displayName = 'Menu.CheckboxItem'

// RadioGroup
interface MenuRadioGroupProps extends React.ComponentPropsWithoutRef<typeof BaseMenu.RadioGroup> {
  className?: string
}

const MenuRadioGroup = React.forwardRef<HTMLDivElement, MenuRadioGroupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseMenu.RadioGroup
        ref={ref}
        className={cn('', className)}
        {...props}
      />
    )
  }
)

MenuRadioGroup.displayName = 'Menu.RadioGroup'

// RadioItem
interface MenuRadioItemProps extends React.ComponentPropsWithoutRef<typeof BaseMenu.RadioItem> {
  className?: string
}

const MenuRadioItem = React.forwardRef<HTMLDivElement, MenuRadioItemProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseMenu.RadioItem
        ref={ref}
        className={cn(
          'relative flex items-center gap-2',
          'pl-8 pr-3 py-2 rounded-sm',
          'text-sm text-grey-900 dark:text-grey-100',
          'cursor-pointer select-none outline-none',
          'data-[highlighted]:bg-grey-100 dark:data-[highlighted]:bg-grey-800',
          'data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed data-[disabled]:pointer-events-none',
          'transition-colors duration-100',
          className
        )}
        {...props}
      >
        <BaseMenu.RadioItemIndicator
          className="absolute left-2 inline-flex items-center justify-center"
        >
          <Circle className="w-3 h-3 fill-brand-accent text-brand-accent" />
        </BaseMenu.RadioItemIndicator>
        {children}
      </BaseMenu.RadioItem>
    )
  }
)

MenuRadioItem.displayName = 'Menu.RadioItem'

// Group
interface MenuGroupProps extends React.ComponentPropsWithoutRef<typeof BaseMenu.Group> {
  className?: string
}

const MenuGroup = React.forwardRef<HTMLDivElement, MenuGroupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseMenu.Group
        ref={ref}
        className={cn('py-1', className)}
        {...props}
      />
    )
  }
)

MenuGroup.displayName = 'Menu.Group'

// GroupLabel
interface MenuGroupLabelProps extends React.ComponentPropsWithoutRef<typeof BaseMenu.GroupLabel> {
  className?: string
}

const MenuGroupLabel = React.forwardRef<HTMLDivElement, MenuGroupLabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseMenu.GroupLabel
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

MenuGroupLabel.displayName = 'Menu.GroupLabel'

// Separator
interface MenuSeparatorProps extends React.ComponentPropsWithoutRef<typeof BaseMenu.Separator> {
  className?: string
}

const MenuSeparator = React.forwardRef<HTMLDivElement, MenuSeparatorProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseMenu.Separator
        ref={ref}
        className={cn(
          'my-1 h-px bg-grey-200 dark:bg-grey-700',
          className
        )}
        {...props}
      />
    )
  }
)

MenuSeparator.displayName = 'Menu.Separator'

// SubmenuRoot
interface MenuSubmenuRootProps extends BaseMenu.SubmenuRoot.Props {}

const MenuSubmenuRoot: React.FC<MenuSubmenuRootProps> = (props) => {
  return <BaseMenu.SubmenuRoot {...props} />
}

MenuSubmenuRoot.displayName = 'Menu.SubmenuRoot'

// SubmenuTrigger
interface MenuSubmenuTriggerProps extends React.ComponentPropsWithoutRef<typeof BaseMenu.SubmenuTrigger> {
  className?: string
}

const MenuSubmenuTrigger = React.forwardRef<HTMLDivElement, MenuSubmenuTriggerProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseMenu.SubmenuTrigger
        ref={ref}
        className={cn(
          'relative flex items-center justify-between gap-2',
          'px-3 py-2 rounded-sm',
          'text-sm text-grey-900 dark:text-grey-100',
          'cursor-pointer select-none outline-none',
          'data-[highlighted]:bg-grey-100 dark:data-[highlighted]:bg-grey-800',
          'data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed data-[disabled]:pointer-events-none',
          'transition-colors duration-100',
          className
        )}
        {...props}
      >
        {children}
        <ChevronRight className="w-4 h-4 ml-auto text-grey-600 dark:text-grey-400" />
      </BaseMenu.SubmenuTrigger>
    )
  }
)

MenuSubmenuTrigger.displayName = 'Menu.SubmenuTrigger'

// Export compound component
export const Menu = {
  Root: MenuRoot,
  Trigger: MenuTrigger,
  Portal: MenuPortal,
  Backdrop: MenuBackdrop,
  Positioner: MenuPositioner,
  Popup: MenuPopup,
  Item: MenuItem,
  CheckboxItem: MenuCheckboxItem,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  Group: MenuGroup,
  GroupLabel: MenuGroupLabel,
  Separator: MenuSeparator,
  SubmenuRoot: MenuSubmenuRoot,
  SubmenuTrigger: MenuSubmenuTrigger,
}

export type {
  MenuRootProps,
  MenuTriggerProps,
  MenuBackdropProps,
  MenuPositionerProps,
  MenuPopupProps,
  MenuItemProps,
  MenuCheckboxItemProps,
  MenuRadioGroupProps,
  MenuRadioItemProps,
  MenuGroupProps,
  MenuGroupLabelProps,
  MenuSeparatorProps,
  MenuSubmenuRootProps,
  MenuSubmenuTriggerProps,
}
