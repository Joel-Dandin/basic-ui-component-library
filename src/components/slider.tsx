import { Slider as BaseSlider } from '@base-ui/react/slider'
import * as React from 'react'
import { cn } from '@/lib/utils'

/**
 * Slider component built with Base UI for accessibility
 * Implements Arcadia design system range input
 *
 * Features:
 * - Keyboard accessible (Arrow keys, Page Up/Down, Home/End)
 * - Screen reader support with formatted values
 * - Focus visible indicators
 * - Smooth dragging interaction
 * - Supports single and range sliders
 *
 * @example
 * ```tsx
 * // Single value slider
 * <Slider
 *   value={value}
 *   onValueChange={setValue}
 *   min={0}
 *   max={100}
 *   step={1}
 * />
 *
 * // Range slider
 * <Slider
 *   value={[min, max]}
 *   onValueChange={([min, max]) => { setMin(min); setMax(max); }}
 *   min={0}
 *   max={100}
 * />
 * ```
 */

export interface SliderProps extends Omit<
  React.ComponentPropsWithoutRef<typeof BaseSlider.Root>,
  'value' | 'defaultValue' | 'onValueChange' | 'onValueCommitted'
> {
  value?: number | number[]
  defaultValue?: number | number[]
  onValueChange?: (value: number | number[]) => void
  onValueCommitted?: (value: number | readonly number[]) => void
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  orientation?: 'horizontal' | 'vertical'
  className?: string
  name?: string
}

const Slider = React.forwardRef<HTMLDivElement, SliderProps>(
  ({ className, value, defaultValue, ...props }, ref) => {
    // Ensure value is always an array for rendering thumbs
    const getValueArray = () => {
      if (Array.isArray(value)) {
        return value
      }
      if (value !== undefined) {
        return [value]
      }
      if (Array.isArray(defaultValue)) {
        return defaultValue
      }
      if (defaultValue !== undefined) {
        return [defaultValue]
      }
      return [0]
    }
    const valueArray = getValueArray()

    return (
      <BaseSlider.Root
        ref={ref}
        value={value}
        defaultValue={defaultValue}
        className={cn(
          'relative flex w-full touch-none select-none items-center',
          'data-disabled:opacity-50 data-disabled:cursor-not-allowed',
          className
        )}
        {...props}
      >
        <BaseSlider.Control className="relative flex w-full items-center">
          <BaseSlider.Track className="relative h-2 w-full grow overflow-hidden rounded-pill bg-grey-300 dark:bg-grey-700">
            <BaseSlider.Indicator className="absolute h-full bg-brand-accent" />
          </BaseSlider.Track>
          {valueArray.map((_, index) => (
            <BaseSlider.Thumb
              key={index}
              index={index}
              className={cn(
                'block h-5 w-5 rounded-pill border-2 border-brand-accent bg-brand-white shadow-elevation2 ring-offset-brand-white transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2',
                'disabled:pointer-events-none disabled:opacity-50',
                'dark:border-brand-accent dark:bg-grey-900 dark:ring-offset-grey-900 dark:focus-visible:ring-brand-accent'
              )}
            />
          ))}
        </BaseSlider.Control>
      </BaseSlider.Root>
    )
  }
)

Slider.displayName = 'Slider'

export { Slider }
