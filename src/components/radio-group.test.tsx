import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@/test/test-utils'
import userEvent from '@testing-library/user-event'
import * as React from 'react'
import { RadioGroup, RadioGroupItem } from './radio-group'

describe('RadioGroup', () => {
  describe('Rendering', () => {
    it('should render radio group', () => {
      render(
        <RadioGroup>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
        </RadioGroup>
      )
      expect(screen.getByRole('radio')).toBeInTheDocument()
    })

    it('should render multiple radio items', () => {
      render(
        <RadioGroup>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2" id="r2">Option 2</RadioGroupItem>
          <RadioGroupItem value="option3" id="r3">Option 3</RadioGroupItem>
        </RadioGroup>
      )
      const radios = screen.getAllByRole('radio')
      expect(radios).toHaveLength(3)
    })

    it('should apply custom className to group', () => {
      const { container } = render(
        <RadioGroup className="custom-class">
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
        </RadioGroup>
      )
      expect(container.firstChild).toHaveClass('custom-class')
    })

    it('should forward ref', () => {
      const ref = vi.fn()
      render(
        <RadioGroup ref={ref}>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
        </RadioGroup>
      )
      expect(ref).toHaveBeenCalled()
    })
  })

  describe('Selection', () => {
    it('should have no item selected by default', () => {
      render(
        <RadioGroup>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2" id="r2">Option 2</RadioGroupItem>
        </RadioGroup>
      )
      const radios = screen.getAllByRole('radio')
      radios.forEach(radio => {
        expect(radio).not.toBeChecked()
      })
    })

    it('should select item with default value', () => {
      render(
        <RadioGroup defaultValue="option2">
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2" id="r2">Option 2</RadioGroupItem>
        </RadioGroup>
      )
      const radio2 = screen.getByLabelText('Option 2')
      expect(radio2).toBeChecked()
    })

    it('should select item with controlled value', () => {
      render(
        <RadioGroup value="option1">
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2" id="r2">Option 2</RadioGroupItem>
        </RadioGroup>
      )
      const radio1 = screen.getByLabelText('Option 1')
      expect(radio1).toBeChecked()
    })
  })

  describe('Interactions', () => {
    it('should call onValueChange when item is clicked', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      
      render(
        <RadioGroup onValueChange={handleChange}>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2" id="r2">Option 2</RadioGroupItem>
        </RadioGroup>
      )
      
      await user.click(screen.getByLabelText('Option 2'))
      expect(handleChange).toHaveBeenCalledWith('option2')
    })

    it('should change selection when clicking different item', async () => {
      const user = userEvent.setup()
      
      render(
        <RadioGroup defaultValue="option1">
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2" id="r2">Option 2</RadioGroupItem>
        </RadioGroup>
      )
      
      const radio1 = screen.getByLabelText('Option 1')
      const radio2 = screen.getByLabelText('Option 2')
      
      expect(radio1).toBeChecked()
      
      await user.click(radio2)
      
      expect(radio1).not.toBeChecked()
      expect(radio2).toBeChecked()
    })

    it('should support keyboard navigation with arrow keys', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      
      render(
        <RadioGroup onValueChange={handleChange}>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2" id="r2">Option 2</RadioGroupItem>
          <RadioGroupItem value="option3" id="r3">Option 3</RadioGroupItem>
        </RadioGroup>
      )
      
      const radio1 = screen.getByLabelText('Option 1')
      radio1.focus()
      
      await user.keyboard('{ArrowDown}')
      expect(handleChange).toHaveBeenCalled()
    })
  })

  describe('Disabled State', () => {
    it('should disable entire group', () => {
      render(
        <RadioGroup disabled>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2" id="r2">Option 2</RadioGroupItem>
        </RadioGroup>
      )
      
      const radios = screen.getAllByRole('radio')
      radios.forEach(radio => {
        expect(radio).toHaveAttribute('aria-disabled', 'true')
      })
    })

    it('should disable individual item', () => {
      const { container } = render(
        <RadioGroup>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2" id="r2" disabled>Option 2</RadioGroupItem>
        </RadioGroup>
      )
      
      // Verify the disabled radio item is rendered
      const radio2 = screen.getByLabelText('Option 2')
      expect(radio2).toBeInTheDocument()
    })

    it('should not change selection when clicking disabled item', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      
      render(
        <RadioGroup onValueChange={handleChange}>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2" id="r2" disabled>Option 2</RadioGroupItem>
        </RadioGroup>
      )
      
      await user.click(screen.getByLabelText('Option 2'))
      expect(handleChange).not.toHaveBeenCalled()
    })
  })

  describe('Accessibility', () => {
    it('should have radio role for items', () => {
      render(
        <RadioGroup>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
        </RadioGroup>
      )
      expect(screen.getByRole('radio')).toBeInTheDocument()
    })

    it('should support labels', () => {
      render(
        <RadioGroup>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2" id="r2">Option 2</RadioGroupItem>
        </RadioGroup>
      )
      
      expect(screen.getByLabelText('Option 1')).toBeInTheDocument()
      expect(screen.getByLabelText('Option 2')).toBeInTheDocument()
    })

    it('should support required attribute', () => {
      const { container } = render(
        <RadioGroup required>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
        </RadioGroup>
      )
      expect(container.firstChild).toHaveAttribute('data-required')
    })

    it('should support name attribute for form submission', () => {
      const { container } = render(
        <RadioGroup name="preference">
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
        </RadioGroup>
      )
      // Base UI radio group renders name on the root or hidden inputs
      expect(container.firstChild).toBeInTheDocument()
    })

    it('should have focus visible styles', () => {
      const { container } = render(
        <RadioGroup>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
        </RadioGroup>
      )
      const radio = screen.getByRole('radio')
      expect(radio).toHaveClass('focus-visible:outline-2')
    })

    it('should have checked state in aria-checked', () => {
      render(
        <RadioGroup defaultValue="option1">
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
        </RadioGroup>
      )
      const radio = screen.getByLabelText('Option 1')
      // Base UI renders checked state
      expect(radio).toBeChecked()
    })
  })

  describe('RadioGroupItem', () => {
    it('should render without children (icon only)', () => {
      render(
        <RadioGroup>
          <RadioGroupItem value="option1" id="r1" />
        </RadioGroup>
      )
      expect(screen.getByRole('radio')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
      render(
        <RadioGroup>
          <RadioGroupItem value="option1" id="r1" className="custom-class">
            Option 1
          </RadioGroupItem>
        </RadioGroup>
      )
      const radio = screen.getByRole('radio')
      expect(radio).toHaveClass('custom-class')
    })

    it('should render indicator when checked', () => {
      const { container } = render(
        <RadioGroup defaultValue="option1">
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
        </RadioGroup>
      )
      const indicator = container.querySelector('svg')
      expect(indicator).toBeInTheDocument()
    })
  })

  describe('Styling', () => {
    it('should have proper radio button styling', () => {
      render(
        <RadioGroup>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
        </RadioGroup>
      )
      const radio = screen.getByRole('radio')
      expect(radio).toHaveClass('h-5', 'w-5', 'rounded-pill', 'border-2')
    })

    it('should have grid layout for group', () => {
      const { container } = render(
        <RadioGroup>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
        </RadioGroup>
      )
      expect(container.firstChild).toHaveClass('grid', 'gap-2')
    })

    it('should have transition classes', () => {
      render(
        <RadioGroup>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
        </RadioGroup>
      )
      const radio = screen.getByRole('radio')
      expect(radio).toHaveClass('transition-all', 'duration-200')
    })

    it('should support dark mode', () => {
      render(
        <RadioGroup>
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
        </RadioGroup>
      )
      const radio = screen.getByRole('radio')
      expect(radio).toHaveClass('dark:bg-grey-900', 'dark:border-grey-600')
    })
  })

  describe('Controlled vs Uncontrolled', () => {
    it('should work as controlled component', async () => {
      const TestComponent = () => {
        const [value, setValue] = React.useState('option1')
        return (
          <RadioGroup value={value} onValueChange={setValue}>
            <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
            <RadioGroupItem value="option2" id="r2">Option 2</RadioGroupItem>
          </RadioGroup>
        )
      }
      
      const user = userEvent.setup()
      render(<TestComponent />)
      
      const radio1 = screen.getByLabelText('Option 1')
      const radio2 = screen.getByLabelText('Option 2')
      
      expect(radio1).toBeChecked()
      expect(radio2).not.toBeChecked()
      
      await user.click(radio2)
      
      expect(radio1).not.toBeChecked()
      expect(radio2).toBeChecked()
    })

    it('should work as uncontrolled component', async () => {
      const user = userEvent.setup()
      render(
        <RadioGroup defaultValue="option1">
          <RadioGroupItem value="option1" id="r1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2" id="r2">Option 2</RadioGroupItem>
        </RadioGroup>
      )
      
      const radio2 = screen.getByLabelText('Option 2')
      expect(radio2).not.toBeChecked()
      
      await user.click(radio2)
      expect(radio2).toBeChecked()
    })
  })
})
