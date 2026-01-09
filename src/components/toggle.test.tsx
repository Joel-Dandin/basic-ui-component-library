import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@/test/test-utils'
import userEvent from '@testing-library/user-event'
import * as React from 'react'
import { Toggle } from './toggle'

describe('Toggle', () => {
  describe('Rendering', () => {
    it('should render toggle button', () => {
      render(<Toggle>Toggle</Toggle>)
      expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('should render with children', () => {
      render(<Toggle>Bold</Toggle>)
      expect(screen.getByText('Bold')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
      render(<Toggle className="custom-class">Toggle</Toggle>)
      expect(screen.getByRole('button')).toHaveClass('custom-class')
    })

    it('should forward ref', () => {
      const ref = vi.fn()
      render(<Toggle ref={ref}>Toggle</Toggle>)
      expect(ref).toHaveBeenCalled()
    })
  })

  describe('Variants', () => {
    it('should render default variant', () => {
      render(<Toggle variant="default">Default</Toggle>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('bg-transparent')
    })

    it('should render outline variant', () => {
      render(<Toggle variant="outline">Outline</Toggle>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('border')
    })

    it('should render accent variant', () => {
      render(<Toggle variant="accent">Accent</Toggle>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('bg-grey-100')
    })
  })

  describe('Sizes', () => {
    it('should render medium size by default', () => {
      render(<Toggle>Medium</Toggle>)
      expect(screen.getByRole('button')).toHaveClass('h-9')
    })

    it('should render small size', () => {
      render(<Toggle size="sm">Small</Toggle>)
      expect(screen.getByRole('button')).toHaveClass('h-8')
    })

    it('should render large size', () => {
      render(<Toggle size="lg">Large</Toggle>)
      expect(screen.getByRole('button')).toHaveClass('h-10')
    })
  })

  describe('Pressed State', () => {
    it('should not be pressed by default', () => {
      render(<Toggle>Toggle</Toggle>)
      const button = screen.getByRole('button')
      expect(button).toHaveAttribute('aria-pressed', 'false')
    })

    it('should be pressed when pressed prop is true', () => {
      render(<Toggle pressed={true}>Pressed</Toggle>)
      const button = screen.getByRole('button')
      expect(button).toHaveAttribute('aria-pressed', 'true')
    })

    it('should support defaultPressed for uncontrolled usage', () => {
      render(<Toggle defaultPressed>Default pressed</Toggle>)
      const button = screen.getByRole('button')
      expect(button).toHaveAttribute('aria-pressed', 'true')
    })
  })

  describe('Disabled State', () => {
    it('should be enabled by default', () => {
      render(<Toggle>Toggle</Toggle>)
      expect(screen.getByRole('button')).not.toBeDisabled()
    })

    it('should be disabled when disabled prop is true', () => {
      render(<Toggle disabled>Disabled</Toggle>)
      expect(screen.getByRole('button')).toBeDisabled()
    })

    it('should have disabled styles', () => {
      render(<Toggle disabled>Disabled</Toggle>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('disabled:opacity-50')
    })
  })

  describe('Interactions', () => {
    it('should toggle when clicked', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Toggle onPressedChange={handleChange}>Toggle</Toggle>)
      
      await user.click(screen.getByRole('button'))
      expect(handleChange).toHaveBeenCalled()
      expect(handleChange.mock.calls[0][0]).toBe(true)
    })

    it('should toggle from pressed to unpressed', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Toggle pressed={true} onPressedChange={handleChange}>Toggle</Toggle>)
      
      await user.click(screen.getByRole('button'))
      expect(handleChange).toHaveBeenCalled()
      expect(handleChange.mock.calls[0][0]).toBe(false)
    })

    it('should not toggle when disabled', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Toggle disabled onPressedChange={handleChange}>Disabled</Toggle>)
      
      await user.click(screen.getByRole('button'))
      expect(handleChange).not.toHaveBeenCalled()
    })

    it('should be keyboard accessible with Space', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Toggle onPressedChange={handleChange}>Keyboard</Toggle>)
      
      const button = screen.getByRole('button')
      button.focus()
      await user.keyboard(' ')
      expect(handleChange).toHaveBeenCalled()
    })

    it('should be keyboard accessible with Enter', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Toggle onPressedChange={handleChange}>Keyboard</Toggle>)
      
      const button = screen.getByRole('button')
      button.focus()
      await user.keyboard('{Enter}')
      expect(handleChange).toHaveBeenCalled()
    })
  })

  describe('Accessibility', () => {
    it('should have button role', () => {
      render(<Toggle>Toggle</Toggle>)
      expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('should have aria-pressed attribute', () => {
      render(<Toggle>Toggle</Toggle>)
      expect(screen.getByRole('button')).toHaveAttribute('aria-pressed')
    })

    it('should update aria-pressed when toggled', async () => {
      const user = userEvent.setup()
      render(<Toggle>Toggle</Toggle>)
      
      const button = screen.getByRole('button')
      expect(button).toHaveAttribute('aria-pressed', 'false')
      
      await user.click(button)
      expect(button).toHaveAttribute('aria-pressed', 'true')
    })

    it('should support aria-label', () => {
      render(<Toggle aria-label="Bold text">B</Toggle>)
      expect(screen.getByLabelText('Bold text')).toBeInTheDocument()
    })

    it('should have focus visible styles', () => {
      render(<Toggle>Toggle</Toggle>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('focus-visible:ring-2')
    })
  })

  describe('Styling', () => {
    it('should have rounded corners', () => {
      render(<Toggle>Toggle</Toggle>)
      expect(screen.getByRole('button')).toHaveClass('rounded-md')
    })

    it('should have transition classes', () => {
      render(<Toggle>Toggle</Toggle>)
      expect(screen.getByRole('button')).toHaveClass('transition-colors')
    })

    it('should have proper text styling', () => {
      render(<Toggle>Toggle</Toggle>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('text-sm', 'font-medium')
    })

    it('should have flexbox layout', () => {
      render(<Toggle>Toggle</Toggle>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('inline-flex', 'items-center', 'justify-center')
    })
  })

  describe('Controlled vs Uncontrolled', () => {
    it('should work as controlled component', async () => {
      const TestComponent = () => {
        const [pressed, setPressed] = React.useState(false)
        return <Toggle pressed={pressed} onPressedChange={setPressed}>Controlled</Toggle>
      }
      
      const user = userEvent.setup()
      render(<TestComponent />)
      
      const button = screen.getByRole('button')
      expect(button).toHaveAttribute('aria-pressed', 'false')
      
      await user.click(button)
      expect(button).toHaveAttribute('aria-pressed', 'true')
    })

    it('should work as uncontrolled component', async () => {
      const user = userEvent.setup()
      render(<Toggle defaultPressed={false}>Uncontrolled</Toggle>)
      
      const button = screen.getByRole('button')
      expect(button).toHaveAttribute('aria-pressed', 'false')
      
      await user.click(button)
      expect(button).toHaveAttribute('aria-pressed', 'true')
    })
  })

  describe('Dark Mode Support', () => {
    it('should have dark mode classes', () => {
      render(<Toggle>Toggle</Toggle>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('dark:hover:bg-grey-800')
    })
  })
})
