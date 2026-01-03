/**
 * Toast Component
 * 
 * A notification system with stacking, animations, and swipe-to-dismiss, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Stacked and anchored toasts
 * - Promise-based toasts (loading, success, error)
 * - Swipe-to-dismiss gestures
 * - Action buttons and undo support
 * - Global toast manager
 * - WCAG 2.1 AA compliant
 * 
 * @example
 * ```tsx
 * // Wrap app with Provider
 * <Toast.Provider>
 *   <App />
 *   <ToastRenderer />
 * </Toast.Provider>
 * 
 * // Use manager to create toasts
 * const toastManager = Toast.useToastManager();
 * toastManager.add({ title: 'Success', description: 'Changes saved' });
 * ```
 */

import * as React from 'react'
import { Toast as BaseToast } from '@base-ui/react/toast'
import { X } from 'lucide-react'
import { cn } from '../lib/utils'

// Create global toast managers
export const stackedToastManager = BaseToast.createToastManager()
export const anchoredToastManager = BaseToast.createToastManager()

// Provider
interface ToastProviderProps extends React.ComponentPropsWithoutRef<typeof BaseToast.Provider> {
  className?: string
}

const ToastProvider: React.FC<ToastProviderProps> = ({ limit = 3, timeout = 5000, toastManager = stackedToastManager, ...props }) => {
  return (
    <BaseToast.Provider
      limit={limit}
      timeout={timeout}
      toastManager={toastManager}
      {...props}
    />
  )
}

ToastProvider.displayName = 'Toast.Provider'

// Portal
interface ToastPortalProps extends React.ComponentPropsWithoutRef<typeof BaseToast.Portal> {
  className?: string
}

const ToastPortal = React.forwardRef<HTMLDivElement, ToastPortalProps>(
  ({ ...props }, ref) => {
    return <BaseToast.Portal ref={ref} {...props} />
  }
)

ToastPortal.displayName = 'Toast.Portal'

// Viewport
interface ToastViewportProps extends React.ComponentPropsWithoutRef<typeof BaseToast.Viewport> {
  className?: string
}

const ToastViewport = React.forwardRef<HTMLDivElement, ToastViewportProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseToast.Viewport
        ref={ref}
        className={cn(
          'fixed bottom-0 right-0 z-[100]',
          'flex flex-col-reverse gap-2',
          'max-w-[420px] p-4',
          'pointer-events-none',
          className
        )}
        {...props}
      />
    )
  }
)

ToastViewport.displayName = 'Toast.Viewport'

// Root
interface ToastRootProps extends React.ComponentPropsWithoutRef<typeof BaseToast.Root> {
  className?: string
}

const ToastRoot = React.forwardRef<HTMLDivElement, ToastRootProps>(
  ({ className, swipeDirection = 'right', ...props }, ref) => {
    return (
      <BaseToast.Root
        ref={ref}
        swipeDirection={swipeDirection}
        className={cn(
          'group pointer-events-auto',
          'relative w-full overflow-hidden rounded-lg',
          'border border-grey-300 dark:border-grey-700',
          'bg-brand-white dark:bg-grey-900',
          'p-4 pr-8 shadow-xl',
          'data-[ending-style]:animate-out data-[ending-style]:fade-out-80',
          'data-[ending-style]:data-[swipe-direction=right]:slide-out-to-right-full',
          'data-[ending-style]:data-[swipe-direction=down]:slide-out-to-bottom-full',
          'data-[starting-style]:animate-in data-[starting-style]:slide-in-from-right-full',
          // Stacking
          'data-[expanded]:translate-y-[var(--toast-offset-y)]',
          // Type variants
          'data-[type=success]:border-success-500 dark:data-[type=success]:border-success-400',
          'data-[type=error]:border-error-500 dark:data-[type=error]:border-error-400',
          'data-[type=loading]:border-brand-accent',
          className
        )}
        style={{
          zIndex: 'calc(1000 - var(--toast-index))',
          transform: 'scale(1 - calc(0.1 * var(--toast-index))) translateX(var(--toast-swipe-movement-x)) translateY(calc(var(--toast-swipe-movement-y) + (var(--toast-index) * -20%)))',
        }}
        {...props}
      />
    )
  }
)

ToastRoot.displayName = 'Toast.Root'

// Content
interface ToastContentProps extends React.ComponentPropsWithoutRef<typeof BaseToast.Content> {
  className?: string
}

const ToastContent = React.forwardRef<HTMLDivElement, ToastContentProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseToast.Content
        ref={ref}
        className={cn(
          'overflow-hidden transition-opacity duration-200',
          'data-[behind]:opacity-0 data-[expanded]:opacity-100',
          className
        )}
        {...props}
      />
    )
  }
)

ToastContent.displayName = 'Toast.Content'

// Title
interface ToastTitleProps extends React.ComponentPropsWithoutRef<typeof BaseToast.Title> {
  className?: string
}

const ToastTitle = React.forwardRef<HTMLHeadingElement, ToastTitleProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseToast.Title
        ref={ref}
        className={cn(
          'text-sm font-semibold text-grey-900 dark:text-grey-100',
          className
        )}
        {...props}
      />
    )
  }
)

ToastTitle.displayName = 'Toast.Title'

// Description
interface ToastDescriptionProps extends React.ComponentPropsWithoutRef<typeof BaseToast.Description> {
  className?: string
}

const ToastDescription = React.forwardRef<HTMLParagraphElement, ToastDescriptionProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseToast.Description
        ref={ref}
        className={cn(
          'text-sm text-grey-700 dark:text-grey-300 opacity-90',
          className
        )}
        {...props}
      />
    )
  }
)

ToastDescription.displayName = 'Toast.Description'

// Action
interface ToastActionProps extends React.ComponentPropsWithoutRef<typeof BaseToast.Action> {
  className?: string
}

const ToastAction = React.forwardRef<HTMLButtonElement, ToastActionProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseToast.Action
        ref={ref}
        className={cn(
          'inline-flex h-8 shrink-0 items-center justify-center rounded-sm',
          'border border-grey-300 dark:border-grey-700',
          'bg-transparent px-3',
          'text-sm font-medium text-grey-900 dark:text-grey-100',
          'hover:bg-grey-100 dark:hover:bg-grey-800',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent',
          'transition-colors duration-150',
          'disabled:pointer-events-none disabled:opacity-50',
          className
        )}
        {...props}
      />
    )
  }
)

ToastAction.displayName = 'Toast.Action'

// Close
interface ToastCloseProps extends React.ComponentPropsWithoutRef<typeof BaseToast.Close> {
  className?: string
}

const ToastClose = React.forwardRef<HTMLButtonElement, ToastCloseProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseToast.Close
        ref={ref}
        className={cn(
          'absolute right-2 top-2',
          'inline-flex h-6 w-6 items-center justify-center',
          'rounded-sm opacity-70',
          'text-grey-700 dark:text-grey-300',
          'hover:opacity-100',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent',
          'transition-opacity duration-150',
          className
        )}
        {...props}
      >
        {children || <X className="h-4 w-4" />}
      </BaseToast.Close>
    )
  }
)

ToastClose.displayName = 'Toast.Close'

// Positioner (for anchored toasts)
interface ToastPositionerProps extends React.ComponentPropsWithoutRef<typeof BaseToast.Positioner> {
  className?: string
}

const ToastPositioner = React.forwardRef<HTMLDivElement, ToastPositionerProps>(
  ({ className, side = 'top', align = 'center', sideOffset = 8, ...props }, ref) => {
    return (
      <BaseToast.Positioner
        ref={ref}
        side={side}
        align={align}
        sideOffset={sideOffset}
        className={cn('z-[100]', className)}
        {...props}
      />
    )
  }
)

ToastPositioner.displayName = 'Toast.Positioner'

// Arrow (for anchored toasts)
interface ToastArrowProps extends React.ComponentPropsWithoutRef<typeof BaseToast.Arrow> {
  className?: string
}

const ToastArrow = React.forwardRef<HTMLDivElement, ToastArrowProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseToast.Arrow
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

ToastArrow.displayName = 'Toast.Arrow'

// Export compound component
export const Toast = {
  Provider: ToastProvider,
  Portal: ToastPortal,
  Viewport: ToastViewport,
  Root: ToastRoot,
  Content: ToastContent,
  Title: ToastTitle,
  Description: ToastDescription,
  Action: ToastAction,
  Close: ToastClose,
  Positioner: ToastPositioner,
  Arrow: ToastArrow,
  useToastManager: BaseToast.useToastManager,
  createToastManager: BaseToast.createToastManager,
}

// Convenience hook for stacked toasts
export const useToast = () => {
  return BaseToast.useToastManager()
}

export type {
  ToastProviderProps,
  ToastPortalProps,
  ToastViewportProps,
  ToastRootProps,
  ToastContentProps,
  ToastTitleProps,
  ToastDescriptionProps,
  ToastActionProps,
  ToastCloseProps,
  ToastPositionerProps,
  ToastArrowProps,
}
