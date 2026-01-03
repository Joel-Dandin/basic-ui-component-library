/**
 * Avatar Component
 * 
 * Displays a user's profile picture, initials, or fallback icon, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Automatic fallback on image load error
 * - Support for initials or custom fallback
 * - Configurable sizes
 * - WCAG 2.1 AA compliant
 * - Proper image loading states
 * 
 * @example
 * ```tsx
 * <Avatar.Root>
 *   <Avatar.Image src="/avatar.jpg" alt="User Name" />
 *   <Avatar.Fallback>UN</Avatar.Fallback>
 * </Avatar.Root>
 * ```
 */

import * as React from 'react'
import { Avatar as BaseAvatar } from '@base-ui/react/avatar'
import { cn } from '../lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'

const avatarVariants = cva(
  [
    'relative flex items-center justify-center shrink-0',
    'overflow-hidden rounded-full',
    'bg-grey-200 dark:bg-grey-800',
    'text-grey-700 dark:text-grey-300',
  ],
  {
    variants: {
      size: {
        sm: 'h-8 w-8 text-xs',
        md: 'h-10 w-10 text-sm',
        lg: 'h-12 w-12 text-base',
        xl: 'h-16 w-16 text-lg',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

// Root
interface AvatarRootProps
  extends React.ComponentPropsWithoutRef<typeof BaseAvatar.Root>,
    VariantProps<typeof avatarVariants> {}

const AvatarRoot = React.forwardRef<HTMLSpanElement, AvatarRootProps>(
  ({ className, size, ...props }, ref) => {
    return (
      <BaseAvatar.Root
        ref={ref}
        className={cn(avatarVariants({ size }), className)}
        {...props}
      />
    )
  }
)

AvatarRoot.displayName = 'Avatar.Root'

// Image
interface AvatarImageProps extends React.ComponentPropsWithoutRef<typeof BaseAvatar.Image> {
  className?: string
}

const AvatarImage = React.forwardRef<HTMLImageElement, AvatarImageProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAvatar.Image
        ref={ref}
        className={cn('h-full w-full object-cover', className)}
        {...props}
      />
    )
  }
)

AvatarImage.displayName = 'Avatar.Image'

// Fallback
interface AvatarFallbackProps extends React.ComponentPropsWithoutRef<typeof BaseAvatar.Fallback> {
  className?: string
}

const AvatarFallback = React.forwardRef<HTMLSpanElement, AvatarFallbackProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseAvatar.Fallback
        ref={ref}
        className={cn(
          'flex h-full w-full items-center justify-center',
          'font-medium uppercase',
          className
        )}
        {...props}
      />
    )
  }
)

AvatarFallback.displayName = 'Avatar.Fallback'

// Export compound component
export const Avatar = {
  Root: AvatarRoot,
  Image: AvatarImage,
  Fallback: AvatarFallback,
}

export type { AvatarRootProps, AvatarImageProps, AvatarFallbackProps }
