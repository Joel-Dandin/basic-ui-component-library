import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Separator } from './separator'

describe('Separator', () => {
  describe('Rendering', () => {
    it('should render separator', () => {
      const { container } = render(<Separator />)
      const separator = container.querySelector('[role="separator"]')
      expect(separator).toBeInTheDocument()
    })

    it('should apply custom className', () => {
      const { container } = render(<Separator className="custom-class" />)
      const separator = container.querySelector('[role="separator"]')
      expect(separator).toHaveClass('custom-class')
    })

    it('should forward ref', () => {
      const ref = vi.fn()
      render(<Separator ref={ref} />)
      expect(ref).toHaveBeenCalled()
    })
  })

  describe('Orientation', () => {
    it('should render horizontal by default', () => {
      const { container } = render(<Separator />)
      const separator = container.querySelector('[role="separator"]')
      expect(separator).toHaveAttribute('aria-orientation', 'horizontal')
      expect(separator).toHaveClass('h-[1px]', 'w-full')
    })

    it('should render vertical orientation', () => {
      const { container } = render(<Separator orientation="vertical" />)
      const separator = container.querySelector('[role="separator"]')
      expect(separator).toHaveAttribute('aria-orientation', 'vertical')
      expect(separator).toHaveClass('h-full', 'w-[1px]')
    })

    it('should render horizontal orientation explicitly', () => {
      const { container } = render(<Separator orientation="horizontal" />)
      const separator = container.querySelector('[role="separator"]')
      expect(separator).toHaveAttribute('aria-orientation', 'horizontal')
    })
  })

  describe('Accessibility', () => {
    it('should have separator role', () => {
      const { container } = render(<Separator />)
      expect(container.querySelector('[role="separator"]')).toBeInTheDocument()
    })

    it('should support decorative prop', () => {
      const { container } = render(<Separator decorative />)
      // Decorative separators have role="none" or no role
      const separator = container.firstChild
      expect(separator).toBeInTheDocument()
    })

    it('should have aria-orientation attribute', () => {
      const { container } = render(<Separator />)
      const separator = container.querySelector('[role="separator"]')
      expect(separator).toHaveAttribute('aria-orientation')
    })
  })

  describe('Styling', () => {
    it('should have proper background color', () => {
      const { container } = render(<Separator />)
      const separator = container.querySelector('[role="separator"]')
      expect(separator).toHaveClass('bg-grey-300')
    })

    it('should support dark mode', () => {
      const { container } = render(<Separator />)
      const separator = container.querySelector('[role="separator"]')
      expect(separator).toHaveClass('dark:bg-grey-700')
    })

    it('should be shrinkable', () => {
      const { container } = render(<Separator />)
      const separator = container.querySelector('[role="separator"]')
      expect(separator).toHaveClass('shrink-0')
    })
  })

  describe('HTML Attributes', () => {
    it('should support data attributes', () => {
      const { container } = render(<Separator data-testid="my-separator" />)
      expect(container.querySelector('[data-testid="my-separator"]')).toBeInTheDocument()
    })
  })
})
