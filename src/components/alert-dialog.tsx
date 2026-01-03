/**
 * AlertDialog Component
 * 
 * A dialog that requires a user response to proceed, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Controlled and uncontrolled modes
 * - Focus trapping and restoration
 * - Keyboard navigation (Escape to close)
 * - Alert role for assistive technologies
 * - WCAG 2.1 AA compliant
 * - Modal overlay with backdrop
 * - Action and cancel buttons
 * 
 * @example
 * ```tsx
 * <AlertDialog.Root>
 *   <AlertDialog.Trigger>Delete Account</AlertDialog.Trigger>
 *   <AlertDialog.Portal>
 *     <AlertDialog.Backdrop />
 *     <AlertDialog.Viewport>
 *       <AlertDialog.Popup>
 *         <AlertDialog.Title>Are you sure?</AlertDialog.Title>
 *         <AlertDialog.Description>
 *           This action cannot be undone.
 *         </AlertDialog.Description>
 *         <div className="flex gap-2">
 *           <AlertDialog.Close>Cancel</AlertDialog.Close>
 *           <button onClick={handleDelete}>Delete</button>
 *         </div>
 *       </AlertDialog.Popup>
 *     </AlertDialog.Viewport>
 *   </AlertDialog.Portal>
 * </AlertDialog.Root>
 * ```
 */

import * as React from 'react'
import { AlertDialog as BaseAlertDialog } from '@base-ui/react/alert-dialog'
import { cn } from '../lib/utils'
import { X } from 'lucide-react'

// Root
interface AlertDialogRootProps extends BaseAlertDialog.Root.Props {}

const AlertDialogRoot: React.FC<AlertDialogRootProps> = (props) => {
  return <BaseAlertDialog.Root {...props} />
}

AlertDialogRoot.displayName = 'AlertDialog.Root'

// Trigger
interface AlertDialogTriggerProps extends React.ComponentPropsWithoutRef<typeof BaseAlertDialog.Trigger> {
  className?: string
}

const AlertDialogTrigger = React.forwardRef<HTMLButtonElement, AlertDialogTriggerProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAlertDialog.Trigger
        ref={ref}
        className={cn(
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

AlertDialogTrigger.displayName = 'AlertDialog.Trigger'

// Portal
const AlertDialogPortal = BaseAlertDialog.Portal
AlertDialogPortal.displayName = 'AlertDialog.Portal'

// Backdrop
interface AlertDialogBackdropProps extends React.ComponentPropsWithoutRef<typeof BaseAlertDialog.Backdrop> {
  className?: string
}

const AlertDialogBackdrop = React.forwardRef<HTMLDivElement, AlertDialogBackdropProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAlertDialog.Backdrop
        ref={ref}
        className={cn(
          'fixed inset-0 z-50 bg-black/50 dark:bg-black/70',
          'data-[starting-style]:opacity-0 data-[ending-style]:opacity-0',
          'transition-opacity duration-200',
          className
        )}
        {...props}
      />
    )
  }
)

AlertDialogBackdrop.displayName = 'AlertDialog.Backdrop'

// Viewport
interface AlertDialogViewportProps extends React.ComponentPropsWithoutRef<typeof BaseAlertDialog.Viewport> {
  className?: string
}

const AlertDialogViewport = React.forwardRef<HTMLDivElement, AlertDialogViewportProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAlertDialog.Viewport
        ref={ref}
        className={cn(
          'fixed inset-0 z-50 flex items-center justify-center p-4',
          className
        )}
        {...props}
      />
    )
  }
)

AlertDialogViewport.displayName = 'AlertDialog.Viewport'

// Popup
interface AlertDialogPopupProps extends React.ComponentPropsWithoutRef<typeof BaseAlertDialog.Popup> {
  className?: string
}

const AlertDialogPopup = React.forwardRef<HTMLDivElement, AlertDialogPopupProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAlertDialog.Popup
        ref={ref}
        className={cn(
          'w-full max-w-md',
          'rounded-lg shadow-lg',
          'bg-brand-white dark:bg-grey-900',
          'border border-grey-300 dark:border-grey-700',
          'p-6',
          
          // Animation states
          'data-[starting-style]:opacity-0 data-[starting-style]:scale-95',
          'data-[ending-style]:opacity-0 data-[ending-style]:scale-95',
          'transition-all duration-200',
          
          className
        )}
        {...props}
      />
    )
  }
)

AlertDialogPopup.displayName = 'AlertDialog.Popup'

// Title
interface AlertDialogTitleProps extends React.ComponentPropsWithoutRef<typeof BaseAlertDialog.Title> {
  className?: string
}

const AlertDialogTitle = React.forwardRef<HTMLHeadingElement, AlertDialogTitleProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAlertDialog.Title
        ref={ref}
        className={cn(
          'text-xl font-semibold text-grey-900 dark:text-grey-100',
          'mb-2',
          className
        )}
        {...props}
      />
    )
  }
)

AlertDialogTitle.displayName = 'AlertDialog.Title'

// Description
interface AlertDialogDescriptionProps extends React.ComponentPropsWithoutRef<typeof BaseAlertDialog.Description> {
  className?: string
}

const AlertDialogDescription = React.forwardRef<HTMLParagraphElement, AlertDialogDescriptionProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAlertDialog.Description
        ref={ref}
        className={cn(
          'text-sm text-grey-700 dark:text-grey-300',
          'mb-6',
          className
        )}
        {...props}
      />
    )
  }
)

AlertDialogDescription.displayName = 'AlertDialog.Description'

// Close
interface AlertDialogCloseProps extends React.ComponentPropsWithoutRef<typeof BaseAlertDialog.Close> {
  className?: string
  variant?: 'default' | 'outline'
}

const AlertDialogClose = React.forwardRef<HTMLButtonElement, AlertDialogCloseProps>(
  ({ className, variant = 'outline', ...props }, ref) => {
    return (
      <BaseAlertDialog.Close
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2',
          'px-4 py-2 rounded-md',
          'text-sm font-medium',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2',
          'dark:focus-visible:ring-offset-grey-900',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'transition-colors duration-150',
          {
            'bg-grey-100 dark:bg-grey-800 text-grey-900 dark:text-grey-100 hover:bg-grey-200 dark:hover:bg-grey-700':
              variant === 'default',
            'border border-grey-300 dark:border-grey-700 bg-transparent hover:bg-grey-100 dark:hover:bg-grey-800 text-grey-900 dark:text-grey-100':
              variant === 'outline',
          },
          className
        )}
        {...props}
      />
    )
  }
)

AlertDialogClose.displayName = 'AlertDialog.Close'

// Close Button (Icon only close button for top-right corner)
interface AlertDialogCloseButtonProps extends React.ComponentPropsWithoutRef<typeof BaseAlertDialog.Close> {
  className?: string
}

const AlertDialogCloseButton = React.forwardRef<HTMLButtonElement, AlertDialogCloseButtonProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseAlertDialog.Close
        ref={ref}
        className={cn(
          'absolute top-4 right-4',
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
      </BaseAlertDialog.Close>
    )
  }
)

AlertDialogCloseButton.displayName = 'AlertDialog.CloseButton'

// Action Button (Helper component for destructive actions)
interface AlertDialogActionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive'
}

const AlertDialogAction = React.forwardRef<HTMLButtonElement, AlertDialogActionProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2',
          'px-4 py-2 rounded-md',
          'text-sm font-medium text-brand-white',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2',
          'dark:focus-visible:ring-offset-grey-900',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'transition-colors duration-150',
          {
            'bg-brand-accent hover:bg-brand-accent/90': variant === 'default',
            'bg-error hover:bg-error/90': variant === 'destructive',
          },
          className
        )}
        {...props}
      />
    )
  }
)

AlertDialogAction.displayName = 'AlertDialog.Action'

// Export compound component
export const AlertDialog = {
  Root: AlertDialogRoot,
  Trigger: AlertDialogTrigger,
  Portal: AlertDialogPortal,
  Backdrop: AlertDialogBackdrop,
  Viewport: AlertDialogViewport,
  Popup: AlertDialogPopup,
  Title: AlertDialogTitle,
  Description: AlertDialogDescription,
  Close: AlertDialogClose,
  CloseButton: AlertDialogCloseButton,
  Action: AlertDialogAction,
}

export type {
  AlertDialogRootProps,
  AlertDialogTriggerProps,
  AlertDialogBackdropProps,
  AlertDialogViewportProps,
  AlertDialogPopupProps,
  AlertDialogTitleProps,
  AlertDialogDescriptionProps,
  AlertDialogCloseProps,
  AlertDialogCloseButtonProps,
  AlertDialogActionProps,
}
