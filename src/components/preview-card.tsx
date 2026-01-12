/**
 * PreviewCard Component
 *
 * A popup that appears when a link is hovered, showing a preview, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 *
 * Features:
 * - Hover activation with delay
 * - Keyboard accessible
 * - Positioned against trigger
 * - Arrow indicator
 * - WCAG 2.1 AA compliant
 *
 * @example
 * ```tsx
 * <PreviewCard.Root>
 *   <PreviewCard.Trigger href="/article">
 *     Read article
 *   </PreviewCard.Trigger>
 *   <PreviewCard.Portal>
 *     <PreviewCard.Positioner>
 *       <PreviewCard.Popup>
 *         <PreviewCard.Arrow />
 *         <h3>Article Preview</h3>
 *         <p>This is a preview of the article...</p>
 *       </PreviewCard.Popup>
 *     </PreviewCard.Positioner>
 *   </PreviewCard.Portal>
 * </PreviewCard.Root>
 * ```
 */

import { PreviewCard as BasePreviewCard } from '@base-ui/react/preview-card'
import * as React from 'react'
import { cn } from '../lib/utils'

// Root
interface PreviewCardRootProps extends React.ComponentPropsWithoutRef<
  typeof BasePreviewCard.Root
> {}

const PreviewCardRoot = React.forwardRef<HTMLDivElement, PreviewCardRootProps>((props, _ref) => {
  return <BasePreviewCard.Root {...props} />
})

PreviewCardRoot.displayName = 'PreviewCard.Root'

// Trigger
interface PreviewCardTriggerProps extends React.ComponentPropsWithoutRef<
  typeof BasePreviewCard.Trigger
> {
  className?: string
}

const PreviewCardTrigger = React.forwardRef<HTMLAnchorElement, PreviewCardTriggerProps>(
  ({ className, delay = 600, closeDelay = 300, ...props }, ref) => {
    return (
      <BasePreviewCard.Trigger
        ref={ref}
        delay={delay}
        closeDelay={closeDelay}
        className={cn(
          'text-brand-accent underline hover:text-brand-accent-hover',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent',
          'transition-colors duration-150',
          className
        )}
        {...props}
      />
    )
  }
)

PreviewCardTrigger.displayName = 'PreviewCard.Trigger'

// Portal
interface PreviewCardPortalProps extends React.ComponentPropsWithoutRef<
  typeof BasePreviewCard.Portal
> {}

const PreviewCardPortal = React.forwardRef<HTMLDivElement, PreviewCardPortalProps>(
  (props, _ref) => {
    return <BasePreviewCard.Portal {...props} />
  }
)

PreviewCardPortal.displayName = 'PreviewCard.Portal'

// Backdrop
interface PreviewCardBackdropProps extends React.ComponentPropsWithoutRef<
  typeof BasePreviewCard.Backdrop
> {
  className?: string
}

const PreviewCardBackdrop = React.forwardRef<HTMLDivElement, PreviewCardBackdropProps>(
  ({ className, ...props }, ref) => {
    return (
      <BasePreviewCard.Backdrop
        ref={ref}
        className={cn('fixed inset-0 z-40', className)}
        {...props}
      />
    )
  }
)

PreviewCardBackdrop.displayName = 'PreviewCard.Backdrop'

// Positioner
interface PreviewCardPositionerProps extends React.ComponentPropsWithoutRef<
  typeof BasePreviewCard.Positioner
> {
  className?: string
}

const PreviewCardPositioner = React.forwardRef<HTMLDivElement, PreviewCardPositionerProps>(
  ({ className, side = 'top', align = 'center', sideOffset = 8, ...props }, ref) => {
    return (
      <BasePreviewCard.Positioner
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

PreviewCardPositioner.displayName = 'PreviewCard.Positioner'

// Popup
interface PreviewCardPopupProps extends React.ComponentPropsWithoutRef<
  typeof BasePreviewCard.Popup
> {
  className?: string
}

const PreviewCardPopup = React.forwardRef<HTMLDivElement, PreviewCardPopupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BasePreviewCard.Popup
        ref={ref}
        className={cn(
          'max-w-sm overflow-hidden rounded-lg',
          'border border-grey-300 dark:border-grey-700',
          'bg-brand-white dark:bg-grey-900',
          'p-4 shadow-xl',
          'data-[starting-style]:animate-in data-[starting-style]:fade-in-80 data-[starting-style]:zoom-in-95',
          'data-[ending-style]:animate-out data-[ending-style]:fade-out-80 data-[ending-style]:zoom-out-95',
          className
        )}
        {...props}
      />
    )
  }
)

PreviewCardPopup.displayName = 'PreviewCard.Popup'

// Arrow
interface PreviewCardArrowProps extends React.ComponentPropsWithoutRef<
  typeof BasePreviewCard.Arrow
> {
  className?: string
}

const PreviewCardArrow = React.forwardRef<HTMLDivElement, PreviewCardArrowProps>(
  ({ className, ...props }, ref) => {
    return (
      <BasePreviewCard.Arrow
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

PreviewCardArrow.displayName = 'PreviewCard.Arrow'

// Export compound component
export const PreviewCard = {
  Root: PreviewCardRoot,
  Trigger: PreviewCardTrigger,
  Portal: PreviewCardPortal,
  Backdrop: PreviewCardBackdrop,
  Positioner: PreviewCardPositioner,
  Popup: PreviewCardPopup,
  Arrow: PreviewCardArrow,
}

export type {
  PreviewCardRootProps,
  PreviewCardTriggerProps,
  PreviewCardPortalProps,
  PreviewCardBackdropProps,
  PreviewCardPositionerProps,
  PreviewCardPopupProps,
  PreviewCardArrowProps,
}
