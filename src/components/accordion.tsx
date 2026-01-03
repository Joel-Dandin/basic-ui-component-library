/**
 * Accordion Component
 * 
 * A set of collapsible panels with headings, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Single or multiple panels open at once
 * - Keyboard navigation (Arrow keys, Home, End, Space, Enter)
 * - Smooth expand/collapse animations
 * - WCAG 2.1 AA compliant
 * - Proper ARIA attributes
 * - Flexible content structure
 * 
 * @example
 * ```tsx
 * <Accordion.Root defaultValue={['item-1']}>
 *   <Accordion.Item value="item-1">
 *     <Accordion.Header>
 *       <Accordion.Trigger>
 *         What is Base UI?
 *       </Accordion.Trigger>
 *     </Accordion.Header>
 *     <Accordion.Panel>
 *       Base UI is a library of unstyled components...
 *     </Accordion.Panel>
 *   </Accordion.Item>
 * </Accordion.Root>
 * ```
 */

import * as React from 'react'
import { Accordion as BaseAccordion } from '@base-ui/react/accordion'
import { cn } from '../lib/utils'
import { ChevronDown } from 'lucide-react'

// Root
interface AccordionRootProps extends React.ComponentPropsWithoutRef<typeof BaseAccordion.Root> {
  className?: string
}

const AccordionRoot = React.forwardRef<HTMLDivElement, AccordionRootProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAccordion.Root
        ref={ref}
        className={cn(
          'w-full',
          'divide-y divide-grey-200 dark:divide-grey-700',
          'border border-grey-200 dark:border-grey-700 rounded-lg',
          'overflow-hidden',
          className
        )}
        {...props}
      />
    )
  }
)

AccordionRoot.displayName = 'Accordion.Root'

// Item
interface AccordionItemProps extends React.ComponentPropsWithoutRef<typeof BaseAccordion.Item> {
  className?: string
}

const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAccordion.Item
        ref={ref}
        className={cn(
          'group',
          'data-[disabled]:opacity-50',
          className
        )}
        {...props}
      />
    )
  }
)

AccordionItem.displayName = 'Accordion.Item'

// Header
interface AccordionHeaderProps extends React.ComponentPropsWithoutRef<typeof BaseAccordion.Header> {
  className?: string
}

const AccordionHeader = React.forwardRef<HTMLHeadingElement, AccordionHeaderProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAccordion.Header
        ref={ref}
        className={cn('flex', className)}
        {...props}
      />
    )
  }
)

AccordionHeader.displayName = 'Accordion.Header'

// Trigger
interface AccordionTriggerProps extends React.ComponentPropsWithoutRef<typeof BaseAccordion.Trigger> {
  className?: string
  showIcon?: boolean
}

const AccordionTrigger = React.forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ className, showIcon = true, children, ...props }, ref) => {
    return (
      <BaseAccordion.Trigger
        ref={ref}
        className={cn(
          'flex flex-1 items-center justify-between gap-3',
          'px-4 py-3',
          'text-left text-sm font-medium',
          'text-grey-900 dark:text-grey-100',
          'bg-brand-white dark:bg-grey-900',
          
          // Hover states
          'hover:bg-grey-50 dark:hover:bg-grey-800',
          
          // Focus states
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-inset',
          
          // Disabled states
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'data-[disabled]:cursor-not-allowed',
          
          // Transitions
          'transition-colors duration-150',
          
          className
        )}
        {...props}
      >
        {children}
        {showIcon && (
          <ChevronDown
            className={cn(
              'w-4 h-4 shrink-0',
              'text-grey-600 dark:text-grey-400',
              'transition-transform duration-200',
              'group-data-[panel-open]:rotate-180'
            )}
          />
        )}
      </BaseAccordion.Trigger>
    )
  }
)

AccordionTrigger.displayName = 'Accordion.Trigger'

// Panel
interface AccordionPanelProps extends React.ComponentPropsWithoutRef<typeof BaseAccordion.Panel> {
  className?: string
}

const AccordionPanel = React.forwardRef<HTMLDivElement, AccordionPanelProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAccordion.Panel
        ref={ref}
        className={cn(
          'overflow-hidden',
          'text-sm text-grey-700 dark:text-grey-300',
          
          // Animation states
          'data-[starting-style]:h-0 data-[ending-style]:h-0',
          'data-[open]:h-[var(--accordion-panel-height)]',
          'transition-[height] duration-200 ease-out',
          
          className
        )}
        {...props}
      >
        <div className="px-4 py-3">{props.children}</div>
      </BaseAccordion.Panel>
    )
  }
)

AccordionPanel.displayName = 'Accordion.Panel'

// Export compound component
export const Accordion = {
  Root: AccordionRoot,
  Item: AccordionItem,
  Header: AccordionHeader,
  Trigger: AccordionTrigger,
  Panel: AccordionPanel,
}

export type {
  AccordionRootProps,
  AccordionItemProps,
  AccordionHeaderProps,
  AccordionTriggerProps,
  AccordionPanelProps,
}
