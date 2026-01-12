/**
 * Toolbar Component
 *
 * A container for grouping a set of buttons and controls, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 *
 * Features:
 * - Keyboard navigation (Arrow keys, Home, End, Tab)
 * - Horizontal or vertical orientation
 * - Integration with other components (Menu, Popover, etc.)
 * - WCAG 2.1 AA compliant
 * - Proper ARIA attributes
 *
 * @example
 * ```tsx
 * <Toolbar.Root>
 *   <Toolbar.Button><Bold /></Toolbar.Button>
 *   <Toolbar.Button><Italic /></Toolbar.Button>
 *   <Toolbar.Separator />
 *   <Toolbar.Button><Link /></Toolbar.Button>
 * </Toolbar.Root>
 * ```
 */

import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar'
import * as React from 'react'
import { cn } from '../lib/utils'

// Root
interface ToolbarRootProps extends React.ComponentPropsWithoutRef<typeof BaseToolbar.Root> {
  className?: string
}

const ToolbarRoot = React.forwardRef<HTMLDivElement, ToolbarRootProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseToolbar.Root
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1',
          'rounded-md border border-grey-300 dark:border-grey-700',
          'bg-brand-white dark:bg-grey-900',
          'p-1.5',
          'data-[orientation=vertical]:flex-col',
          className
        )}
        {...props}
      />
    )
  }
)

ToolbarRoot.displayName = 'Toolbar.Root'

// Button
interface ToolbarButtonProps extends React.ComponentPropsWithoutRef<typeof BaseToolbar.Button> {
  className?: string
}

const ToolbarButton = React.forwardRef<HTMLButtonElement, ToolbarButtonProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseToolbar.Button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center',
          'h-9 w-9 rounded-sm',
          'text-grey-700 dark:text-grey-300',
          'hover:bg-grey-100 dark:hover:bg-grey-800',
          'hover:text-grey-900 dark:hover:text-grey-100',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent',
          'data-[disabled]:opacity-50 data-[disabled]:pointer-events-none',
          'transition-colors duration-150',
          className
        )}
        {...props}
      />
    )
  }
)

ToolbarButton.displayName = 'Toolbar.Button'

// Link
interface ToolbarLinkProps extends React.ComponentPropsWithoutRef<typeof BaseToolbar.Link> {
  className?: string
}

const ToolbarLink = React.forwardRef<HTMLAnchorElement, ToolbarLinkProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseToolbar.Link
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center',
          'h-9 px-3 rounded-sm',
          'text-sm font-medium text-grey-700 dark:text-grey-300',
          'hover:bg-grey-100 dark:hover:bg-grey-800',
          'hover:text-grey-900 dark:hover:text-grey-100',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent',
          'transition-colors duration-150',
          className
        )}
        {...props}
      />
    )
  }
)

ToolbarLink.displayName = 'Toolbar.Link'

// Input
interface ToolbarInputProps extends React.ComponentPropsWithoutRef<typeof BaseToolbar.Input> {
  className?: string
}

const ToolbarInput = React.forwardRef<HTMLInputElement, ToolbarInputProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseToolbar.Input
        ref={ref}
        className={cn(
          'h-9 px-3 rounded-sm',
          'bg-brand-white dark:bg-grey-900',
          'border border-grey-300 dark:border-grey-700',
          'text-sm text-grey-900 dark:text-grey-100',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent',
          'data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed',
          'transition-colors duration-150',
          className
        )}
        {...props}
      />
    )
  }
)

ToolbarInput.displayName = 'Toolbar.Input'

// Group
interface ToolbarGroupProps extends React.ComponentPropsWithoutRef<typeof BaseToolbar.Group> {
  className?: string
}

const ToolbarGroup = React.forwardRef<HTMLDivElement, ToolbarGroupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseToolbar.Group
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1',
          'data-[orientation=vertical]:flex-col',
          className
        )}
        {...props}
      />
    )
  }
)

ToolbarGroup.displayName = 'Toolbar.Group'

// Separator
interface ToolbarSeparatorProps extends React.ComponentPropsWithoutRef<
  typeof BaseToolbar.Separator
> {
  className?: string
}

const ToolbarSeparator = React.forwardRef<HTMLDivElement, ToolbarSeparatorProps>(
  ({ className, orientation, ...props }, ref) => {
    return (
      <BaseToolbar.Separator
        ref={ref}
        orientation={orientation}
        className={cn(
          'bg-grey-300 dark:bg-grey-700',
          orientation === 'vertical' ? 'h-full w-[1px] mx-1' : 'h-[1px] w-full my-1',
          'data-[orientation=horizontal]:h-[1px] data-[orientation=horizontal]:w-full data-[orientation=horizontal]:my-1',
          'data-[orientation=vertical]:h-full data-[orientation=vertical]:w-[1px] data-[orientation=vertical]:mx-1',
          className
        )}
        {...props}
      />
    )
  }
)

ToolbarSeparator.displayName = 'Toolbar.Separator'

// Export compound component
export const Toolbar = {
  Root: ToolbarRoot,
  Button: ToolbarButton,
  Link: ToolbarLink,
  Input: ToolbarInput,
  Group: ToolbarGroup,
  Separator: ToolbarSeparator,
}

export type {
  ToolbarRootProps,
  ToolbarButtonProps,
  ToolbarLinkProps,
  ToolbarInputProps,
  ToolbarGroupProps,
  ToolbarSeparatorProps,
}
