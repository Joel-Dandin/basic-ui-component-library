/**
 * Popover Component
 * 
 * An accessible popup anchored to a trigger element, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Controlled and uncontrolled modes
 * - Keyboard navigation (Escape to close)
 * - Focus management
 * - Flexible positioning with collision detection
 * - WCAG 2.1 AA compliant
 * - Support for hover triggers
 * - Optional backdrop overlay
 * 
 * @example
 * ```tsx
 * <Popover.Root>
 *   <Popover.Trigger>Open Popover</Popover.Trigger>
 *   <Popover.Portal>
 *     <Popover.Positioner>
 *       <Popover.Popup>
 *         <Popover.Title>Popover Title</Popover.Title>
 *         <Popover.Description>
 *           This is the popover content.
 *         </Popover.Description>
 *         <Popover.Close>Close</Popover.Close>
 *       </Popover.Popup>
 *     </Popover.Positioner>
 *   </Popover.Portal>
 * </Popover.Root>
 * ```
 */

import * as React from 'react'
import { Popover as BasePopover } from '@base-ui/react/popover'
import { cn } from '../lib/utils'
import { X } from 'lucide-react'

// Root
interface PopoverRootProps extends BasePopover.Root.Props {}

const PopoverRoot: React.FC<PopoverRootProps> = (props) => {
  return <BasePopover.Root {...props} />
}

PopoverRoot.displayName = 'Popover.Root'

// Trigger
interface PopoverTriggerProps extends React.ComponentPropsWithoutRef<typeof BasePopover.Trigger> {
  className?: string
}

const PopoverTrigger = React.forwardRef<HTMLButtonElement, PopoverTriggerProps>(
  ({ className, ...props }, ref) => {
    return (
      <BasePopover.Trigger
        ref={ref}
        className={cn(
          // Base trigger styles (optional - can be unstyled)
          'inline-flex items-center justify-center',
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

PopoverTrigger.displayName = 'Popover.Trigger'

// Backdrop
interface PopoverBackdropProps extends React.ComponentPropsWithoutRef<typeof BasePopover.Backdrop> {
  className?: string
}

const PopoverBackdrop = React.forwardRef<HTMLDivElement, PopoverBackdropProps>(
  ({ className, ...props }, ref) => {
    return (
      <BasePopover.Backdrop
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

PopoverBackdrop.displayName = 'Popover.Backdrop'

// Portal
const PopoverPortal = BasePopover.Portal
PopoverPortal.displayName = 'Popover.Portal'

// Positioner
interface PopoverPositionerProps extends React.ComponentPropsWithoutRef<typeof BasePopover.Positioner> {
  className?: string
}

const PopoverPositioner = React.forwardRef<HTMLDivElement, PopoverPositionerProps>(
  ({ className, sideOffset = 8, ...props }, ref) => {
    return (
      <BasePopover.Positioner
        ref={ref}
        sideOffset={sideOffset}
        className={cn('z-50', className)}
        {...props}
      />
    )
  }
)

PopoverPositioner.displayName = 'Popover.Positioner'

// Popup
interface PopoverPopupProps extends React.ComponentPropsWithoutRef<typeof BasePopover.Popup> {
  className?: string
}

const PopoverPopup = React.forwardRef<HTMLDivElement, PopoverPopupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BasePopover.Popup
        ref={ref}
        className={cn(
          'w-80 max-w-[calc(100vw-2rem)]',
          'rounded-lg shadow-lg',
          'bg-brand-white dark:bg-grey-900',
          'border border-grey-300 dark:border-grey-700',
          'p-4',
          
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

PopoverPopup.displayName = 'Popover.Popup'

// Arrow
interface PopoverArrowProps extends React.ComponentPropsWithoutRef<typeof BasePopover.Arrow> {
  className?: string
}

const PopoverArrow = React.forwardRef<HTMLDivElement, PopoverArrowProps>(
  ({ className, ...props }, ref) => {
    return (
      <BasePopover.Arrow
        ref={ref}
        className={cn(
          'absolute w-3 h-3',
          'before:absolute before:inset-0',
          'before:bg-brand-white dark:before:bg-grey-900',
          'before:border-grey-300 dark:before:border-grey-700',
          'before:rotate-45',
          'data-[side=top]:before:border-r data-[side=top]:before:border-b',
          'data-[side=bottom]:before:border-l data-[side=bottom]:before:border-t',
          'data-[side=left]:before:border-t data-[side=left]:before:border-r',
          'data-[side=right]:before:border-b data-[side=right]:before:border-l',
          className
        )}
        {...props}
      />
    )
  }
)

PopoverArrow.displayName = 'Popover.Arrow'

// Title
interface PopoverTitleProps extends React.ComponentPropsWithoutRef<typeof BasePopover.Title> {
  className?: string
}

const PopoverTitle = React.forwardRef<HTMLHeadingElement, PopoverTitleProps>(
  ({ className, ...props }, ref) => {
    return (
      <BasePopover.Title
        ref={ref}
        className={cn(
          'text-lg font-semibold text-grey-900 dark:text-grey-100',
          'mb-2',
          className
        )}
        {...props}
      />
    )
  }
)

PopoverTitle.displayName = 'Popover.Title'

// Description
interface PopoverDescriptionProps extends React.ComponentPropsWithoutRef<typeof BasePopover.Description> {
  className?: string
}

const PopoverDescription = React.forwardRef<HTMLParagraphElement, PopoverDescriptionProps>(
  ({ className, ...props }, ref) => {
    return (
      <BasePopover.Description
        ref={ref}
        className={cn(
          'text-sm text-grey-700 dark:text-grey-300',
          'mb-4',
          className
        )}
        {...props}
      />
    )
  }
)

PopoverDescription.displayName = 'Popover.Description'

// Close
interface PopoverCloseProps extends React.ComponentPropsWithoutRef<typeof BasePopover.Close> {
  className?: string
}

const PopoverClose = React.forwardRef<HTMLButtonElement, PopoverCloseProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BasePopover.Close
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
      >
        {children}
      </BasePopover.Close>
    )
  }
)

PopoverClose.displayName = 'Popover.Close'

// Close Button (Icon only close button for top-right corner)
interface PopoverCloseButtonProps extends React.ComponentPropsWithoutRef<typeof BasePopover.Close> {
  className?: string
}

const PopoverCloseButton = React.forwardRef<HTMLButtonElement, PopoverCloseButtonProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BasePopover.Close
        ref={ref}
        className={cn(
          'absolute top-3 right-3',
          'inline-flex items-center justify-center',
          'w-6 h-6 rounded-sm',
          'text-grey-600 dark:text-grey-400',
          'hover:bg-grey-100 dark:hover:bg-grey-800',
          'hover:text-grey-900 dark:hover:text-grey-100',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'transition-colors duration-150',
          className
        )}
        {...props}
      >
        {children || <X className="w-4 h-4" />}
      </BasePopover.Close>
    )
  }
)

PopoverCloseButton.displayName = 'Popover.CloseButton'

// Viewport
interface PopoverViewportProps extends React.ComponentPropsWithoutRef<typeof BasePopover.Viewport> {
  className?: string
}

const PopoverViewport = React.forwardRef<HTMLDivElement, PopoverViewportProps>(
  ({ className, ...props }, ref) => {
    return (
      <BasePopover.Viewport
        ref={ref}
        className={cn('relative', className)}
        {...props}
      />
    )
  }
)

PopoverViewport.displayName = 'Popover.Viewport'

// Export compound component
export const Popover = {
  Root: PopoverRoot,
  Trigger: PopoverTrigger,
  Backdrop: PopoverBackdrop,
  Portal: PopoverPortal,
  Positioner: PopoverPositioner,
  Popup: PopoverPopup,
  Arrow: PopoverArrow,
  Title: PopoverTitle,
  Description: PopoverDescription,
  Close: PopoverClose,
  CloseButton: PopoverCloseButton,
  Viewport: PopoverViewport,
}

export type {
  PopoverRootProps,
  PopoverTriggerProps,
  PopoverBackdropProps,
  PopoverPositionerProps,
  PopoverPopupProps,
  PopoverArrowProps,
  PopoverTitleProps,
  PopoverDescriptionProps,
  PopoverCloseProps,
  PopoverCloseButtonProps,
  PopoverViewportProps,
}
