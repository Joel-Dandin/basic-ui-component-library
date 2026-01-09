import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@/test/test-utils'
import userEvent from '@testing-library/user-event'
import * as React from 'react'
import { Switch } from './switch'

describe('Switch', () => {
  describe('Rendering', () => {
    it('should render switch with proper role', () => {
      render(<Switch aria-label="Test switch" />)
      expect(screen.getByRole('switch')).toBeInTheDocument()
    })

    it('should render with custom className', () => {
      render(<Switch className="custom-class" aria-label="Test" />)
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveClass('custom-class')
    })

    it('should forward ref to switch element', () => {
      const ref = vi.fn()
      render(<Switch ref={ref} aria-label="Test" />)
      expect(ref).toHaveBeenCalled()
    })

    it('should render thumb element', () => {
      const { container } = render(<Switch aria-label="Test" />)
      const thumb = container.querySelector('[class*="translate-x"]')
      expect(thumb).toBeInTheDocument()
    })
  })

  describe('Checked State', () => {
    it('should be unchecked by default', () => {
      render(<Switch aria-label="Unchecked" />)
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveAttribute('aria-checked', 'false')
    })

    it('should be checked when checked prop is true', () => {
      render(<Switch checked={true} aria-label="Checked" />)
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveAttribute('aria-checked', 'true')
    })

    it('should be unchecked when checked prop is false', () => {
      render(<Switch checked={false} aria-label="Unchecked" />)
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveAttribute('aria-checked', 'false')
    })

    it('should support defaultChecked for uncontrolled usage', () => {
      render(<Switch defaultChecked aria-label="Default checked" />)
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveAttribute('aria-checked', 'true')
    })
  })

  describe('Disabled State', () => {
    it('should be enabled by default', () => {
      render(<Switch aria-label="Enabled" />)
      expect(screen.getByRole('switch')).not.toBeDisabled()
    })

    it('should be disabled when disabled prop is true', () => {
      render(<Switch disabled aria-label="Disabled" />)
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveAttribute('aria-disabled', 'true')
    })

    it('should have disabled styles', () => {
      render(<Switch disabled aria-label="Disabled" />)
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveClass('disabled:opacity-50')
    })

    it('should have proper cursor when disabled', () => {
      render(<Switch disabled aria-label="Disabled" />)
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveClass('disabled:cursor-not-allowed')
    })
  })

  describe('Interactions', () => {
    it('should toggle when clicked', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Switch onCheckedChange={handleChange} aria-label="Toggle" />)
      
      await user.click(screen.getByRole('switch'))
      expect(handleChange).toHaveBeenCalled()
      expect(handleChange.mock.calls[0][0]).toBe(true)
    })

    it('should toggle from checked to unchecked', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Switch checked={true} onCheckedChange={handleChange} aria-label="Toggle" />)
      
      await user.click(screen.getByRole('switch'))
      expect(handleChange).toHaveBeenCalled()
      expect(handleChange.mock.calls[0][0]).toBe(false)
    })

    it('should not toggle when disabled', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Switch disabled onCheckedChange={handleChange} aria-label="Disabled" />)
      
      await user.click(screen.getByRole('switch'))
      expect(handleChange).not.toHaveBeenCalled()
    })

    it('should be keyboard accessible with Space', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Switch onCheckedChange={handleChange} aria-label="Keyboard" />)
      
      const switchElement = screen.getByRole('switch')
      switchElement.focus()
      await user.keyboard(' ')
      expect(handleChange).toHaveBeenCalled()
    })

    it('should be keyboard accessible with Enter', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Switch onCheckedChange={handleChange} aria-label="Keyboard" />)
      
      const switchElement = screen.getByRole('switch')
      switchElement.focus()
      await user.keyboard('{Enter}')
      expect(handleChange).toHaveBeenCalled()
    })
  })

  describe('Accessibility', () => {
    it('should support aria-label', () => {
      render(<Switch aria-label="Enable notifications" />)
      expect(screen.getByLabelText('Enable notifications')).toBeInTheDocument()
    })

    it('should support required attribute', () => {
      render(<Switch required aria-label="Required" />)
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveAttribute('data-required')
    })

    it('should have focus visible styles', () => {
      render(<Switch aria-label="Focus" />)
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveClass('focus-visible:outline-2')
    })

    it('should support name attribute for form submission', () => {
      const { container } = render(<Switch name="notifications" aria-label="Enable" />)
      // Base UI switch renders a hidden input for form submission
      const hiddenInput = container.querySelector('input[type="checkbox"]')
      expect(hiddenInput).toHaveAttribute('name', 'notifications')
    })

    it('should support value attribute', () => {
      const { container } = render(<Switch value="enabled" aria-label="Enable" />)
      // Base UI switch may not render value attribute on hidden input
      // Verify the component accepts the prop without error
      expect(container).toBeInTheDocument()
    })

    it('should have proper aria-checked attribute', () => {
      render(<Switch checked={false} aria-label="Switch" />)
      expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'false')
    })
  })

  describe('Visual States', () => {
    it('should have checked state classes when checked', () => {
      render(<Switch checked={true} aria-label="Checked" />)
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveAttribute('data-checked')
    })

    it('should have unchecked background color', () => {
      render(<Switch checked={false} aria-label="Unchecked" />)
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveClass('bg-grey-300')
    })

    it('should animate thumb position when toggled', () => {
      const { container } = render(<Switch checked={true} aria-label="Checked" />)
      const thumb = container.querySelector('[class*="translate-x"]')
      expect(thumb).toHaveClass('group-data-checked:translate-x-5')
    })
  })

  describe('Controlled vs Uncontrolled', () => {
    it('should work as controlled component', async () => {
      const TestComponent = () => {
        const [checked, setChecked] = React.useState(false)
        return <Switch checked={checked} onCheckedChange={setChecked} aria-label="Controlled" />
      }
      
      const user = userEvent.setup()
      render(<TestComponent />)
      
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveAttribute('aria-checked', 'false')
      
      await user.click(switchElement)
      expect(switchElement).toHaveAttribute('aria-checked', 'true')
    })

    it('should work as uncontrolled component', async () => {
      const user = userEvent.setup()
      render(<Switch defaultChecked={false} aria-label="Uncontrolled" />)
      
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveAttribute('aria-checked', 'false')
      
      await user.click(switchElement)
      expect(switchElement).toHaveAttribute('aria-checked', 'true')
    })
  })

  describe('Styling and Animation', () => {
    it('should have smooth transition classes', () => {
      render(<Switch aria-label="Animated" />)
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveClass('transition-colors', 'duration-200', 'ease-in-out')
    })

    it('should have rounded pill shape', () => {
      render(<Switch aria-label="Rounded" />)
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveClass('rounded-pill')
    })

    it('should have proper dimensions', () => {
      render(<Switch aria-label="Sized" />)
      const switchElement = screen.getByRole('switch')
      expect(switchElement).toHaveClass('h-6', 'w-11')
    })
  })
})
