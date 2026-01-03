import * as React from 'react'
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import { cn } from '@/lib/utils'

/**
 * Tooltip component built with Base UI for accessibility
 * Implements Arcadia design system tooltips
 * 
 * Features:
 * - Appears on hover/focus
 * - Keyboard accessible
 * - Screen reader support (but not announced - use Popover for critical info)
 * - Positioning with collision detection
 * 
 * @example
 * ```tsx
 * <TooltipProvider>
 *   <Tooltip>
 *     <TooltipTrigger>Hover me</TooltipTrigger>
 *     <TooltipContent>
 *       Tooltip content
 *     </TooltipContent>
 *   </Tooltip>
 * </TooltipProvider>
 * ```
 */

const TooltipProvider = BaseTooltip.Provider

const Tooltip = BaseTooltip.Root

const TooltipTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof BaseTooltip.Trigger>
>(({ className, ...props }, ref) => (
  <BaseTooltip.Trigger
    ref={ref}
    className={cn(className)}
    {...props}
  />
))
TooltipTrigger.displayName = 'TooltipTrigger'

const TooltipContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseTooltip.Popup> & {
    sideOffset?: number
  }
>(({ className, sideOffset = 4, ...props }, ref) => (
  <BaseTooltip.Portal>
    <BaseTooltip.Positioner sideOffset={sideOffset}>
      <BaseTooltip.Popup
        ref={ref}
        className={cn(
          'z-50 overflow-hidden rounded-md bg-brand-black px-3 py-1.5 text-body-s text-brand-white shadow-elevation2',
          'data-open:animate-in data-closed:animate-out',
          'data-closed:fade-out-0 data-open:fade-in-0',
          'data-closed:zoom-out-95 data-open:zoom-in-95',
          'data-side-bottom:slide-in-from-top-2 data-side-left:slide-in-from-right-2',
          'data-side-right:slide-in-from-left-2 data-side-top:slide-in-from-bottom-2',
          'dark:bg-grey-800',
          className
        )}
        {...props}
      />
    </BaseTooltip.Positioner>
  </BaseTooltip.Portal>
))
TooltipContent.displayName = 'TooltipContent'

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
