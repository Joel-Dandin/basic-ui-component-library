/**
 * NavigationMenu Component
 * 
 * A collection of links and menus for website navigation, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Hover and click activation
 * - Nested navigation menus
 * - Animated transitions
 * - Viewport clipping
 * - Keyboard navigation
 * - WCAG 2.1 AA compliant
 * 
 * @example
 * ```tsx
 * <NavigationMenu.Root>
 *   <NavigationMenu.List>
 *     <NavigationMenu.Item>
 *       <NavigationMenu.Trigger>
 *         Products
 *         <NavigationMenu.Icon />
 *       </NavigationMenu.Trigger>
 *       <NavigationMenu.Content>
 *         <NavigationMenu.Link href="/products/software">Software</NavigationMenu.Link>
 *         <NavigationMenu.Link href="/products/hardware">Hardware</NavigationMenu.Link>
 *       </NavigationMenu.Content>
 *     </NavigationMenu.Item>
 *   </NavigationMenu.List>
 * </NavigationMenu.Root>
 * ```
 */

import * as React from 'react'
import { NavigationMenu as BaseNavigationMenu } from '@base-ui/react/navigation-menu'
import { ChevronDown } from 'lucide-react'
import { cn } from '../lib/utils'

// Root
interface NavigationMenuRootProps extends React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.Root> {
  className?: string
}

const NavigationMenuRoot = React.forwardRef<HTMLDivElement, NavigationMenuRootProps>(
  ({ className, orientation = 'horizontal', ...props }, ref) => {
    return (
      <BaseNavigationMenu.Root
        ref={ref}
        orientation={orientation}
        className={cn(
          'relative z-10 flex',
          'data-[orientation=vertical]:flex-col',
          className
        )}
        {...props}
      />
    )
  }
)

NavigationMenuRoot.displayName = 'NavigationMenu.Root'

// List
interface NavigationMenuListProps extends React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.List> {
  className?: string
}

const NavigationMenuList = React.forwardRef<HTMLDivElement, NavigationMenuListProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseNavigationMenu.List
        ref={ref}
        className={cn(
          'group flex flex-1 list-none items-center justify-center gap-1',
          className
        )}
        {...props}
      />
    )
  }
)

NavigationMenuList.displayName = 'NavigationMenu.List'

// Item
interface NavigationMenuItemProps extends React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.Item> {
  className?: string
}

const NavigationMenuItem = React.forwardRef<HTMLDivElement, NavigationMenuItemProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseNavigationMenu.Item
        ref={ref}
        className={cn('relative', className)}
        {...props}
      />
    )
  }
)

NavigationMenuItem.displayName = 'NavigationMenu.Item'

// Trigger
interface NavigationMenuTriggerProps extends React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.Trigger> {
  className?: string
}

const NavigationMenuTrigger = React.forwardRef<HTMLButtonElement, NavigationMenuTriggerProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseNavigationMenu.Trigger
        ref={ref}
        className={cn(
          'group inline-flex h-10 w-max items-center justify-center gap-1',
          'rounded-md px-4 py-2',
          'bg-brand-white dark:bg-grey-900',
          'text-sm font-medium text-grey-900 dark:text-grey-100',
          'hover:bg-grey-100 dark:hover:bg-grey-800',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent',
          'data-[popup-open]:bg-grey-100 dark:data-[popup-open]:bg-grey-800',
          'transition-colors duration-150',
          className
        )}
        {...props}
      >
        {children}
      </BaseNavigationMenu.Trigger>
    )
  }
)

NavigationMenuTrigger.displayName = 'NavigationMenu.Trigger'

// Icon
interface NavigationMenuIconProps extends React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.Icon> {
  className?: string
}

const NavigationMenuIcon = React.forwardRef<HTMLDivElement, NavigationMenuIconProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseNavigationMenu.Icon
        ref={ref}
        className={cn('relative top-[1px]', className)}
        {...props}
      >
        {children || <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[popup-open]:rotate-180" aria-hidden="true" />}
      </BaseNavigationMenu.Icon>
    )
  }
)

NavigationMenuIcon.displayName = 'NavigationMenu.Icon'

// Content
interface NavigationMenuContentProps extends React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.Content> {
  className?: string
}

const NavigationMenuContent = React.forwardRef<HTMLDivElement, NavigationMenuContentProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseNavigationMenu.Content
        ref={ref}
        className={cn(
          'left-0 top-0 w-full',
          'data-[starting-style]:animate-in data-[starting-style]:fade-in',
          'data-[ending-style]:animate-out data-[ending-style]:fade-out',
          className
        )}
        {...props}
      />
    )
  }
)

NavigationMenuContent.displayName = 'NavigationMenu.Content'

// Link
interface NavigationMenuLinkProps extends React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.Link> {
  className?: string
}

const NavigationMenuLink = React.forwardRef<HTMLAnchorElement, NavigationMenuLinkProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseNavigationMenu.Link
        ref={ref}
        className={cn(
          'block select-none space-y-1 rounded-md p-3',
          'leading-none no-underline outline-none',
          'text-grey-900 dark:text-grey-100',
          'hover:bg-grey-100 dark:hover:bg-grey-800',
          'focus-visible:bg-grey-100 dark:focus-visible:bg-grey-800',
          'data-[active]:bg-grey-100 dark:data-[active]:bg-grey-800',
          'transition-colors duration-150',
          className
        )}
        {...props}
      />
    )
  }
)

NavigationMenuLink.displayName = 'NavigationMenu.Link'

// Backdrop
interface NavigationMenuBackdropProps extends React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.Backdrop> {
  className?: string
}

const NavigationMenuBackdrop = React.forwardRef<HTMLDivElement, NavigationMenuBackdropProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseNavigationMenu.Backdrop
        ref={ref}
        className={cn(
          'fixed inset-0 z-40',
          'bg-grey-900/20 dark:bg-grey-900/80',
          'data-[starting-style]:animate-in data-[starting-style]:fade-in',
          'data-[ending-style]:animate-out data-[ending-style]:fade-out',
          className
        )}
        {...props}
      />
    )
  }
)

NavigationMenuBackdrop.displayName = 'NavigationMenu.Backdrop'

// Portal
interface NavigationMenuPortalProps extends React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.Portal> {}

const NavigationMenuPortal = React.forwardRef<HTMLDivElement, NavigationMenuPortalProps>(
  (props, _ref) => {
    return <BaseNavigationMenu.Portal {...props} />
  }
)

NavigationMenuPortal.displayName = 'NavigationMenu.Portal'

// Positioner
interface NavigationMenuPositionerProps extends React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.Positioner> {
  className?: string
}

const NavigationMenuPositioner = React.forwardRef<HTMLDivElement, NavigationMenuPositionerProps>(
  ({ className, side = 'bottom', align = 'center', sideOffset = 8, ...props }, ref) => {
    return (
      <BaseNavigationMenu.Positioner
        ref={ref}
        side={side}
        align={align}
        sideOffset={sideOffset}
        className={cn('absolute left-0 top-full z-50', className)}
        {...props}
      />
    )
  }
)

NavigationMenuPositioner.displayName = 'NavigationMenu.Positioner'

// Popup
interface NavigationMenuPopupProps extends React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.Popup> {
  className?: string
}

const NavigationMenuPopup = React.forwardRef<HTMLDivElement, NavigationMenuPopupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseNavigationMenu.Popup
        ref={ref}
        className={cn(
          'overflow-hidden rounded-lg',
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

NavigationMenuPopup.displayName = 'NavigationMenu.Popup'

// Viewport
interface NavigationMenuViewportProps extends React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.Viewport> {
  className?: string
}

const NavigationMenuViewport = React.forwardRef<HTMLDivElement, NavigationMenuViewportProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseNavigationMenu.Viewport
        ref={ref}
        className={cn(
          'relative overflow-hidden',
          'origin-top-center',
          'transition-[width,height] duration-300 ease-in-out',
          className
        )}
        {...props}
      />
    )
  }
)

NavigationMenuViewport.displayName = 'NavigationMenu.Viewport'

// Arrow
interface NavigationMenuArrowProps extends React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.Arrow> {
  className?: string
}

const NavigationMenuArrow = React.forwardRef<HTMLDivElement, NavigationMenuArrowProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseNavigationMenu.Arrow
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

NavigationMenuArrow.displayName = 'NavigationMenu.Arrow'

// Export compound component
export const NavigationMenu = {
  Root: NavigationMenuRoot,
  List: NavigationMenuList,
  Item: NavigationMenuItem,
  Trigger: NavigationMenuTrigger,
  Icon: NavigationMenuIcon,
  Content: NavigationMenuContent,
  Link: NavigationMenuLink,
  Backdrop: NavigationMenuBackdrop,
  Portal: NavigationMenuPortal,
  Positioner: NavigationMenuPositioner,
  Popup: NavigationMenuPopup,
  Viewport: NavigationMenuViewport,
  Arrow: NavigationMenuArrow,
}

export type {
  NavigationMenuRootProps,
  NavigationMenuListProps,
  NavigationMenuItemProps,
  NavigationMenuTriggerProps,
  NavigationMenuIconProps,
  NavigationMenuContentProps,
  NavigationMenuLinkProps,
  NavigationMenuBackdropProps,
  NavigationMenuPortalProps,
  NavigationMenuPositionerProps,
  NavigationMenuPopupProps,
  NavigationMenuViewportProps,
  NavigationMenuArrowProps,
}
