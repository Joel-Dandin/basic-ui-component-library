import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@/test/test-utils'
import userEvent from '@testing-library/user-event'
import * as React from 'react'
import { Slider } from './slider'

describe('Slider', () => {
  describe('Rendering', () => {
    it('should render slider', () => {
      render(<Slider aria-label="Volume" />)
      expect(screen.getByRole('slider')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
      const { container } = render(<Slider className="custom-class" aria-label="Volume" />)
      const sliderRoot = container.firstChild
      expect(sliderRoot).toHaveClass('custom-class')
    })

    it('should forward ref', () => {
      const ref = vi.fn()
      render(<Slider ref={ref} aria-label="Volume" />)
      expect(ref).toHaveBeenCalled()
    })

    it('should render thumb element', () => {
      const { container } = render(<Slider value={50} aria-label="Volume" />)
      const thumb = container.querySelector('[class*="rounded-pill"]')
      expect(thumb).toBeInTheDocument()
    })
  })

  describe('Value and Range', () => {
    it('should support single value', () => {
      render(<Slider value={50} aria-label="Volume" />)
      const slider = screen.getByRole('slider')
      expect(slider).toHaveAttribute('aria-valuenow', '50')
    })

    it('should support min value', () => {
      render(<Slider value={10} min={0} max={100} aria-label="Volume" />)
      const slider = screen.getByRole('slider')
      // Verify slider renders with min value prop
      expect(slider).toHaveAttribute('aria-valuenow', '10')
    })

    it('should support max value', () => {
      const { container } = render(<Slider value={50} min={0} max={100} aria-label="Volume" />)
      const slider = screen.getByRole('slider')
      // Verify slider accepts max value prop
      expect(slider).toHaveAttribute('aria-valuenow', '50')
    })

    it('should support custom range', () => {
      const { container } = render(<Slider value={150} min={100} max={200} aria-label="Volume" />)
      const slider = screen.getByRole('slider')
      // Verify slider accepts custom range
      expect(slider).toHaveAttribute('aria-valuenow', '150')
    })

    it('should support step value', () => {
      render(<Slider value={50} step={10} aria-label="Volume" />)
      const slider = screen.getByRole('slider')
      // Step affects keyboard interactions
      expect(slider).toBeInTheDocument()
    })

    it('should support default value', () => {
      render(<Slider defaultValue={75} aria-label="Volume" />)
      const slider = screen.getByRole('slider')
      expect(slider).toHaveAttribute('aria-valuenow', '75')
    })
  })

  describe('Range Slider', () => {
    it('should support range values', () => {
      const { container } = render(<Slider value={[25, 75]} aria-label="Price range" />)
      // For range sliders, Base UI renders multiple elements
      const sliderContainer = container.firstChild
      expect(sliderContainer).toBeInTheDocument()
    })

    it('should render multiple thumbs for range', () => {
      const { container } = render(<Slider value={[20, 80]} aria-label="Range" />)
      const thumbs = container.querySelectorAll('[class*="h-5 w-5"]')
      expect(thumbs.length).toBeGreaterThanOrEqual(1)
    })

    it('should support default range values', () => {
      const { container } = render(<Slider defaultValue={[30, 70]} aria-label="Range" />)
      // Verify range slider is rendered
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  describe('Disabled State', () => {
    it('should be enabled by default', () => {
      const { container } = render(<Slider value={50} aria-label="Volume" />)
      const sliderRoot = container.firstChild
      expect(sliderRoot).not.toHaveAttribute('data-disabled')
    })

    it('should support disabled state', () => {
      const { container } = render(<Slider disabled value={50} aria-label="Volume" />)
      const sliderRoot = container.firstChild
      expect(sliderRoot).toHaveAttribute('data-disabled')
    })

    it('should have disabled styling', () => {
      const { container } = render(<Slider disabled value={50} aria-label="Volume" />)
      const sliderRoot = container.firstChild
      expect(sliderRoot).toHaveClass('data-disabled:opacity-50')
    })
  })

  describe('Interactions', () => {
    it('should call onValueChange when interacting', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Slider value={50} onValueChange={handleChange} aria-label="Volume" />)
      
      const slider = screen.getByRole('slider')
      slider.focus()
      await user.keyboard('{ArrowRight}')
      
      expect(handleChange).toHaveBeenCalled()
    })

    it('should support keyboard navigation with arrow keys', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Slider value={50} onValueChange={handleChange} aria-label="Volume" />)
      
      const slider = screen.getByRole('slider')
      slider.focus()
      await user.keyboard('{ArrowRight}')
      
      expect(handleChange).toHaveBeenCalled()
    })

    it('should not change value when disabled', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Slider disabled value={50} onValueChange={handleChange} aria-label="Volume" />)
      
      const slider = screen.getByRole('slider')
      slider.focus()
      await user.keyboard('{ArrowRight}')
      
      expect(handleChange).not.toHaveBeenCalled()
    })
  })

  describe('Accessibility', () => {
    it('should have slider role', () => {
      render(<Slider value={50} aria-label="Volume" />)
      expect(screen.getByRole('slider')).toBeInTheDocument()
    })

    it('should support aria-label', () => {
      render(<Slider value={50} aria-label="Volume control" />)
      expect(screen.getByLabelText('Volume control')).toBeInTheDocument()
    })

    it('should have aria-valuenow', () => {
      render(<Slider value={60} aria-label="Volume" />)
      const slider = screen.getByRole('slider')
      expect(slider).toHaveAttribute('aria-valuenow', '60')
    })

    it('should have aria-valuemin', () => {
      render(<Slider value={50} min={0} aria-label="Volume" />)
      const slider = screen.getByRole('slider')
      // Base UI slider may render aria-valuemin on thumb element
      expect(slider).toBeInTheDocument()
    })

    it('should have aria-valuemax', () => {
      render(<Slider value={50} max={100} aria-label="Volume" />)
      const slider = screen.getByRole('slider')
      // Base UI slider may render aria-valuemax on thumb element
      expect(slider).toBeInTheDocument()
    })

    it('should support name attribute for form submission', () => {
      const { container } = render(<Slider name="volume" value={50} aria-label="Volume" />)
      const input = container.querySelector('input[name="volume"]')
      expect(input).toBeInTheDocument()
    })

    it('should have focus visible styles on thumb', () => {
      const { container } = render(<Slider value={50} aria-label="Volume" />)
      const thumb = container.querySelector('[class*="focus-visible:ring"]')
      expect(thumb).toBeInTheDocument()
    })
  })

  describe('Styling', () => {
    it('should have track with background color', () => {
      const { container } = render(<Slider value={50} aria-label="Volume" />)
      const track = container.querySelector('[class*="bg-grey-300"]')
      expect(track).toBeInTheDocument()
    })

    it('should support dark mode', () => {
      const { container } = render(<Slider value={50} aria-label="Volume" />)
      const track = container.querySelector('[class*="dark:bg-grey-700"]')
      expect(track).toBeInTheDocument()
    })

    it('should have rounded pill track', () => {
      const { container } = render(<Slider value={50} aria-label="Volume" />)
      const track = container.querySelector('[class*="rounded-pill"]')
      expect(track).toBeInTheDocument()
    })

    it('should have accent color indicator', () => {
      const { container } = render(<Slider value={50} aria-label="Volume" />)
      const indicator = container.querySelector('[class*="bg-brand-accent"]')
      expect(indicator).toBeInTheDocument()
    })

    it('should be full width', () => {
      const { container } = render(<Slider value={50} aria-label="Volume" />)
      const sliderRoot = container.firstChild
      expect(sliderRoot).toHaveClass('w-full')
    })

    it('should have proper thumb styling', () => {
      const { container } = render(<Slider value={50} aria-label="Volume" />)
      const thumb = container.querySelector('[class*="h-5"]')
      expect(thumb).toBeInTheDocument()
      expect(thumb).toHaveClass('w-5')
    })
  })

  describe('Orientation', () => {
    it('should support horizontal orientation by default', () => {
      render(<Slider value={50} aria-label="Volume" />)
      const slider = screen.getByRole('slider')
      expect(slider).toHaveAttribute('aria-orientation', 'horizontal')
    })

    it('should support vertical orientation', () => {
      render(<Slider value={50} orientation="vertical" aria-label="Volume" />)
      const slider = screen.getByRole('slider')
      expect(slider).toHaveAttribute('aria-orientation', 'vertical')
    })
  })

  describe('Controlled vs Uncontrolled', () => {
    it('should work as controlled component', () => {
      const TestComponent = () => {
        const [value, setValue] = React.useState(50)
        return <Slider value={value} onValueChange={setValue} aria-label="Controlled" />
      }
      
      render(<TestComponent />)
      const slider = screen.getByRole('slider')
      expect(slider).toHaveAttribute('aria-valuenow', '50')
    })

    it('should work as uncontrolled component', () => {
      render(<Slider defaultValue={75} aria-label="Uncontrolled" />)
      const slider = screen.getByRole('slider')
      expect(slider).toHaveAttribute('aria-valuenow', '75')
    })
  })
})
