/**
 * Menubar Component
 * 
 * A menu bar providing commands and options for applications, following the Arcadia Atelier design system.
 * Built with Base UI for accessibility and Tailwind CSS for styling.
 * 
 * Features:
 * - Horizontal menu bar
 * - Multiple menu roots
 * - Keyboard navigation
 * - Integration with Menu component
 * - WCAG 2.1 AA compliant
 * 
 * @example
 * ```tsx
 * <Menubar>
 *   <Menu.Root>
 *     <Menu.Trigger>File</Menu.Trigger>
 *     <Menu.Portal>
 *       <Menu.Positioner>
 *         <Menu.Popup>
 *           <Menu.Item>New</Menu.Item>
 *           <Menu.Item>Open</Menu.Item>
 *         </Menu.Popup>
 *       </Menu.Positioner>
 *     </Menu.Portal>
 *   </Menu.Root>
 * </Menubar>
 * ```
 */

import * as React from 'react'
import { Menubar as BaseMenubar } from '@base-ui/react/menubar'
import { cn } from '../lib/utils'

interface MenubarProps extends React.ComponentPropsWithoutRef<typeof BaseMenubar> {
  className?: string
}

export const Menubar = React.forwardRef<HTMLDivElement, MenubarProps>(
  ({ className, orientation = 'horizontal', ...props }, ref) => {
    return (
      <BaseMenubar
        ref={ref}
        orientation={orientation}
        className={cn(
          'flex items-center gap-1',
          'rounded-md border border-grey-300 dark:border-grey-700',
          'bg-brand-white dark:bg-grey-900',
          'p-1',
          'data-[orientation=vertical]:flex-col',
          className
        )}
        {...props}
      />
    )
  }
)

Menubar.displayName = 'Menubar'

export type { MenubarProps }
