import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@/test/test-utils'
import userEvent from '@testing-library/user-event'
import * as React from 'react'
import { Checkbox } from './checkbox'

describe('Checkbox', () => {
  describe('Rendering', () => {
    it('should render checkbox with proper role', () => {
      render(<Checkbox aria-label="Test checkbox" />)
      expect(screen.getByRole('checkbox')).toBeInTheDocument()
    })

    it('should render with custom className', () => {
      render(<Checkbox className="custom-class" aria-label="Test" />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveClass('custom-class')
    })

    it('should forward ref to checkbox element', () => {
      const ref = vi.fn()
      render(<Checkbox ref={ref} aria-label="Test" />)
      expect(ref).toHaveBeenCalled()
    })
  })

  describe('Checked State', () => {
    it('should be unchecked by default', () => {
      render(<Checkbox aria-label="Unchecked" />)
      expect(screen.getByRole('checkbox')).not.toBeChecked()
    })

    it('should be checked when checked prop is true', () => {
      render(<Checkbox checked={true} aria-label="Checked" />)
      expect(screen.getByRole('checkbox')).toBeChecked()
    })

    it('should be unchecked when checked prop is false', () => {
      render(<Checkbox checked={false} aria-label="Unchecked" />)
      expect(screen.getByRole('checkbox')).not.toBeChecked()
    })

    it('should support defaultChecked for uncontrolled usage', () => {
      render(<Checkbox defaultChecked aria-label="Default checked" />)
      expect(screen.getByRole('checkbox')).toBeChecked()
    })

    it('should support indeterminate state', () => {
      render(<Checkbox checked="indeterminate" aria-label="Indeterminate" />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('data-indeterminate')
    })
  })

  describe('Disabled State', () => {
    it('should be enabled by default', () => {
      render(<Checkbox aria-label="Enabled" />)
      expect(screen.getByRole('checkbox')).not.toBeDisabled()
    })

    it('should be disabled when disabled prop is true', () => {
      render(<Checkbox disabled aria-label="Disabled" />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('aria-disabled', 'true')
    })

    it('should have disabled styles', () => {
      render(<Checkbox disabled aria-label="Disabled" />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveClass('disabled:opacity-50')
    })
  })

  describe('Interactions', () => {
    it('should toggle when clicked', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Checkbox onCheckedChange={handleChange} aria-label="Toggle" />)
      
      await user.click(screen.getByRole('checkbox'))
      expect(handleChange).toHaveBeenCalled()
      expect(handleChange.mock.calls[0][0]).toBe(true)
    })

    it('should toggle from checked to unchecked', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Checkbox checked={true} onCheckedChange={handleChange} aria-label="Toggle" />)
      
      await user.click(screen.getByRole('checkbox'))
      expect(handleChange).toHaveBeenCalled()
      expect(handleChange.mock.calls[0][0]).toBe(false)
    })

    it('should not toggle when disabled', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Checkbox disabled onCheckedChange={handleChange} aria-label="Disabled" />)
      
      await user.click(screen.getByRole('checkbox'))
      expect(handleChange).not.toHaveBeenCalled()
    })

    it('should be keyboard accessible with Space', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Checkbox onCheckedChange={handleChange} aria-label="Keyboard" />)
      
      const checkbox = screen.getByRole('checkbox')
      checkbox.focus()
      await user.keyboard(' ')
      expect(handleChange).toHaveBeenCalled()
    })
  })

  describe('Accessibility', () => {
    it('should support aria-label', () => {
      render(<Checkbox aria-label="Custom label" />)
      expect(screen.getByLabelText('Custom label')).toBeInTheDocument()
    })

    it('should support required attribute', () => {
      render(<Checkbox required aria-label="Required" />)
      expect(screen.getByRole('checkbox')).toBeRequired()
    })

    it('should have focus visible styles', () => {
      render(<Checkbox aria-label="Focus" />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveClass('focus-visible:outline-2')
    })

    it('should support name attribute for form submission', () => {
      const { container } = render(<Checkbox name="terms" aria-label="Accept" />)
      // Base UI checkbox renders a hidden input for form submission
      const hiddenInput = container.querySelector('input[type="checkbox"]')
      expect(hiddenInput).toHaveAttribute('name', 'terms')
    })

    it('should support value attribute', () => {
      const { container } = render(<Checkbox value="accepted" aria-label="Accept" />)
      // Base UI checkbox renders a hidden input for form submission
      const hiddenInput = container.querySelector('input[type="checkbox"]')
      expect(hiddenInput).toHaveAttribute('value', 'accepted')
    })
  })

  describe('Visual States', () => {
    it('should have proper checked state classes', () => {
      render(<Checkbox checked={true} aria-label="Checked" />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('data-checked')
    })

    it('should render check icon when checked', () => {
      const { container } = render(<Checkbox checked={true} aria-label="Checked" />)
      const icon = container.querySelector('svg')
      expect(icon).toBeInTheDocument()
    })

    it('should render minus icon when indeterminate', () => {
      const { container } = render(<Checkbox checked="indeterminate" aria-label="Indeterminate" />)
      const icon = container.querySelector('svg')
      expect(icon).toBeInTheDocument()
    })
  })

  describe('Controlled vs Uncontrolled', () => {
    it('should work as controlled component', async () => {
      const TestComponent = () => {
        const [checked, setChecked] = React.useState(false)
        return <Checkbox checked={checked} onCheckedChange={setChecked} aria-label="Controlled" />
      }
      
      const user = userEvent.setup()
      render(<TestComponent />)
      
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).not.toBeChecked()
      
      await user.click(checkbox)
      expect(checkbox).toBeChecked()
    })

    it('should work as uncontrolled component', async () => {
      const user = userEvent.setup()
      render(<Checkbox defaultChecked={false} aria-label="Uncontrolled" />)
      
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).not.toBeChecked()
      
      await user.click(checkbox)
      expect(checkbox).toBeChecked()
    })
  })
})
