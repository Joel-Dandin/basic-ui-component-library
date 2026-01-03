/**
 * Collapsible Component
 * 
 * A collapsible panel controlled by a trigger button, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Controlled and uncontrolled modes
 * - Keyboard navigation (Space, Enter to toggle)
 * - Smooth expand/collapse animations
 * - WCAG 2.1 AA compliant
 * - Proper ARIA attributes
 * 
 * @example
 * ```tsx
 * <Collapsible.Root>
 *   <Collapsible.Trigger>Toggle Content</Collapsible.Trigger>
 *   <Collapsible.Panel>
 *     Collapsible content goes here...
 *   </Collapsible.Panel>
 * </Collapsible.Root>
 * ```
 */

import * as React from 'react'
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import { cn } from '../lib/utils'

// Root
interface CollapsibleRootProps extends React.ComponentPropsWithoutRef<typeof BaseCollapsible.Root> {
  className?: string
}

const CollapsibleRoot = React.forwardRef<HTMLDivElement, CollapsibleRootProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCollapsible.Root
        ref={ref}
        className={cn('w-full', className)}
        {...props}
      />
    )
  }
)

CollapsibleRoot.displayName = 'Collapsible.Root'

// Trigger
interface CollapsibleTriggerProps extends React.ComponentPropsWithoutRef<typeof BaseCollapsible.Trigger> {
  className?: string
}

const CollapsibleTrigger = React.forwardRef<HTMLButtonElement, CollapsibleTriggerProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCollapsible.Trigger
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2',
          'px-4 py-2 rounded-md',
          'bg-grey-100 dark:bg-grey-800',
          'text-sm font-medium text-grey-900 dark:text-grey-100',
          'hover:bg-grey-200 dark:hover:bg-grey-700',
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

CollapsibleTrigger.displayName = 'Collapsible.Trigger'

// Panel
interface CollapsiblePanelProps extends React.ComponentPropsWithoutRef<typeof BaseCollapsible.Panel> {
  className?: string
}

const CollapsiblePanel = React.forwardRef<HTMLDivElement, CollapsiblePanelProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseCollapsible.Panel
        ref={ref}
        className={cn(
          'overflow-hidden',
          'text-sm text-grey-700 dark:text-grey-300',
          
          // Animation states
          'data-[starting-style]:h-0 data-[ending-style]:h-0',
          'data-[open]:h-[var(--collapsible-panel-height)]',
          'transition-[height] duration-200 ease-out',
          
          className
        )}
        {...props}
      />
    )
  }
)

CollapsiblePanel.displayName = 'Collapsible.Panel'

// Export compound component
export const Collapsible = {
  Root: CollapsibleRoot,
  Trigger: CollapsibleTrigger,
  Panel: CollapsiblePanel,
}

export type {
  CollapsibleRootProps,
  CollapsibleTriggerProps,
  CollapsiblePanelProps,
}
