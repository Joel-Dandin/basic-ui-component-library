/**
 * ScrollArea Component
 * 
 * A native scroll container with custom scrollbars, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Custom styled scrollbars
 * - Horizontal and vertical scrolling
 * - Scroll indicators
 * - Overflow detection
 * - WCAG 2.1 AA compliant
 * 
 * @example
 * ```tsx
 * <ScrollArea.Root>
 *   <ScrollArea.Viewport>
 *     <ScrollArea.Content>
 *       Your content here...
 *     </ScrollArea.Content>
 *   </ScrollArea.Viewport>
 *   <ScrollArea.Scrollbar orientation="vertical">
 *     <ScrollArea.Thumb />
 *   </ScrollArea.Scrollbar>
 *   <ScrollArea.Corner />
 * </ScrollArea.Root>
 * ```
 */

import * as React from 'react'
import { ScrollArea as BaseScrollArea } from '@base-ui/react/scroll-area'
import { cn } from '../lib/utils'

// Root
interface ScrollAreaRootProps extends React.ComponentPropsWithoutRef<typeof BaseScrollArea.Root> {
  className?: string
}

const ScrollAreaRoot = React.forwardRef<HTMLDivElement, ScrollAreaRootProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseScrollArea.Root
        ref={ref}
        className={cn('relative overflow-hidden', className)}
        {...props}
      />
    )
  }
)

ScrollAreaRoot.displayName = 'ScrollArea.Root'

// Viewport
interface ScrollAreaViewportProps extends React.ComponentPropsWithoutRef<typeof BaseScrollArea.Viewport> {
  className?: string
}

const ScrollAreaViewport = React.forwardRef<HTMLDivElement, ScrollAreaViewportProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseScrollArea.Viewport
        ref={ref}
        className={cn('h-full w-full rounded-[inherit]', className)}
        {...props}
      />
    )
  }
)

ScrollAreaViewport.displayName = 'ScrollArea.Viewport'

// Content
interface ScrollAreaContentProps extends React.ComponentPropsWithoutRef<typeof BaseScrollArea.Content> {
  className?: string
}

const ScrollAreaContent = React.forwardRef<HTMLDivElement, ScrollAreaContentProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseScrollArea.Content
        ref={ref}
        className={cn('min-w-full', className)}
        {...props}
      />
    )
  }
)

ScrollAreaContent.displayName = 'ScrollArea.Content'

// Scrollbar
interface ScrollAreaScrollbarProps extends React.ComponentPropsWithoutRef<typeof BaseScrollArea.Scrollbar> {
  className?: string
}

const ScrollAreaScrollbar = React.forwardRef<HTMLDivElement, ScrollAreaScrollbarProps>(
  ({ className, orientation = 'vertical', ...props }, ref) => {
    return (
      <BaseScrollArea.Scrollbar
        ref={ref}
        orientation={orientation}
        className={cn(
          'flex touch-none select-none transition-colors',
          'bg-grey-100 dark:bg-grey-800',
          'hover:bg-grey-200 dark:hover:bg-grey-700',
          orientation === 'vertical' && 'h-full w-2.5 border-l border-l-transparent p-[1px]',
          orientation === 'horizontal' && 'h-2.5 flex-col border-t border-t-transparent p-[1px]',
          className
        )}
        {...props}
      />
    )
  }
)

ScrollAreaScrollbar.displayName = 'ScrollArea.Scrollbar'

// Thumb
interface ScrollAreaThumbProps extends React.ComponentPropsWithoutRef<typeof BaseScrollArea.Thumb> {
  className?: string
}

const ScrollAreaThumb = React.forwardRef<HTMLDivElement, ScrollAreaThumbProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseScrollArea.Thumb
        ref={ref}
        className={cn(
          'relative flex-1 rounded-pill',
          'bg-grey-400 dark:bg-grey-600',
          'hover:bg-grey-500 dark:hover:bg-grey-500',
          className
        )}
        {...props}
      />
    )
  }
)

ScrollAreaThumb.displayName = 'ScrollArea.Thumb'

// Corner
interface ScrollAreaCornerProps extends React.ComponentPropsWithoutRef<typeof BaseScrollArea.Corner> {
  className?: string
}

const ScrollAreaCorner = React.forwardRef<HTMLDivElement, ScrollAreaCornerProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseScrollArea.Corner
        ref={ref}
        className={cn('bg-grey-100 dark:bg-grey-800', className)}
        {...props}
      />
    )
  }
)

ScrollAreaCorner.displayName = 'ScrollArea.Corner'

// Export compound component
export const ScrollArea = {
  Root: ScrollAreaRoot,
  Viewport: ScrollAreaViewport,
  Content: ScrollAreaContent,
  Scrollbar: ScrollAreaScrollbar,
  Thumb: ScrollAreaThumb,
  Corner: ScrollAreaCorner,
}

export type {
  ScrollAreaRootProps,
  ScrollAreaViewportProps,
  ScrollAreaContentProps,
  ScrollAreaScrollbarProps,
  ScrollAreaThumbProps,
  ScrollAreaCornerProps,
}
