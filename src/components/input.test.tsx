import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@/test/test-utils'
import userEvent from '@testing-library/user-event'
import { Input } from './input'

describe('Input', () => {
  describe('Rendering', () => {
    it('should render input element', () => {
      render(<Input aria-label="Test input" />)
      expect(screen.getByLabelText('Test input')).toBeInTheDocument()
    })

    it('should render with placeholder', () => {
      render(<Input placeholder="Enter text" aria-label="Test" />)
      expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
      render(<Input className="custom-class" aria-label="Test" />)
      const input = screen.getByLabelText('Test')
      expect(input).toHaveClass('custom-class')
    })

    it('should forward ref', () => {
      const ref = vi.fn()
      render(<Input ref={ref} aria-label="Test" />)
      expect(ref).toHaveBeenCalled()
    })
  })

  describe('Input Types', () => {
    it('should render text input by default', () => {
      render(<Input aria-label="Test" />)
      expect(screen.getByLabelText('Test')).toHaveAttribute('type', 'text')
    })

    it('should support email type', () => {
      render(<Input type="email" aria-label="Email" />)
      expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email')
    })

    it('should support password type', () => {
      render(<Input type="password" aria-label="Password" />)
      expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password')
    })

    it('should support number type', () => {
      render(<Input type="number" aria-label="Number" />)
      expect(screen.getByLabelText('Number')).toHaveAttribute('type', 'number')
    })

    it('should support tel type', () => {
      render(<Input type="tel" aria-label="Phone" />)
      expect(screen.getByLabelText('Phone')).toHaveAttribute('type', 'tel')
    })

    it('should support url type', () => {
      render(<Input type="url" aria-label="URL" />)
      expect(screen.getByLabelText('URL')).toHaveAttribute('type', 'url')
    })

    it('should support search type', () => {
      render(<Input type="search" aria-label="Search" />)
      expect(screen.getByLabelText('Search')).toHaveAttribute('type', 'search')
    })
  })

  describe('Value and Change Handling', () => {
    it('should accept value prop', () => {
      render(<Input value="test value" aria-label="Test" readOnly />)
      expect(screen.getByLabelText('Test')).toHaveValue('test value')
    })

    it('should accept defaultValue prop', () => {
      render(<Input defaultValue="default text" aria-label="Test" />)
      expect(screen.getByLabelText('Test')).toHaveValue('default text')
    })

    it('should call onChange when typing', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Input onChange={handleChange} aria-label="Test" />)
      
      const input = screen.getByLabelText('Test')
      await user.type(input, 'hello')
      
      expect(handleChange).toHaveBeenCalled()
      expect(input).toHaveValue('hello')
    })

    it('should be clearable', async () => {
      const user = userEvent.setup()
      render(<Input defaultValue="clear me" aria-label="Test" />)
      
      const input = screen.getByLabelText('Test')
      await user.clear(input)
      
      expect(input).toHaveValue('')
    })
  })

  describe('Disabled State', () => {
    it('should be enabled by default', () => {
      render(<Input aria-label="Test" />)
      expect(screen.getByLabelText('Test')).not.toBeDisabled()
    })

    it('should be disabled when disabled prop is true', () => {
      render(<Input disabled aria-label="Test" />)
      expect(screen.getByLabelText('Test')).toBeDisabled()
    })

    it('should have disabled styles', () => {
      render(<Input disabled aria-label="Test" />)
      const input = screen.getByLabelText('Test')
      expect(input).toHaveClass('disabled:opacity-50')
    })

    it('should not accept input when disabled', async () => {
      const handleChange = vi.fn()
      const user = userEvent.setup()
      render(<Input disabled onChange={handleChange} aria-label="Test" />)
      
      const input = screen.getByLabelText('Test')
      await user.type(input, 'text')
      
      expect(handleChange).not.toHaveBeenCalled()
    })
  })

  describe('Required and Validation', () => {
    it('should support required attribute', () => {
      render(<Input required aria-label="Required" />)
      expect(screen.getByLabelText('Required')).toBeRequired()
    })

    it('should support pattern validation', () => {
      render(<Input pattern="[0-9]+" aria-label="Numbers only" />)
      expect(screen.getByLabelText('Numbers only')).toHaveAttribute('pattern', '[0-9]+')
    })

    it('should support minLength', () => {
      render(<Input minLength={5} aria-label="Min length" />)
      expect(screen.getByLabelText('Min length')).toHaveAttribute('minLength', '5')
    })

    it('should support maxLength', () => {
      render(<Input maxLength={10} aria-label="Max length" />)
      expect(screen.getByLabelText('Max length')).toHaveAttribute('maxLength', '10')
    })

    it('should support min for number inputs', () => {
      render(<Input type="number" min={0} aria-label="Min value" />)
      expect(screen.getByLabelText('Min value')).toHaveAttribute('min', '0')
    })

    it('should support max for number inputs', () => {
      render(<Input type="number" max={100} aria-label="Max value" />)
      expect(screen.getByLabelText('Max value')).toHaveAttribute('max', '100')
    })
  })

  describe('Accessibility', () => {
    it('should support aria-label', () => {
      render(<Input aria-label="Custom label" />)
      expect(screen.getByLabelText('Custom label')).toBeInTheDocument()
    })

    it('should support aria-describedby', () => {
      render(
        <>
          <Input aria-describedby="description" aria-label="Input" />
          <div id="description">Helper text</div>
        </>
      )
      expect(screen.getByLabelText('Input')).toHaveAttribute('aria-describedby', 'description')
    })

    it('should support aria-invalid for error state', () => {
      render(<Input aria-invalid="true" aria-label="Error input" />)
      expect(screen.getByLabelText('Error input')).toHaveAttribute('aria-invalid', 'true')
    })

    it('should have focus visible styles', () => {
      render(<Input aria-label="Focus" />)
      const input = screen.getByLabelText('Focus')
      expect(input).toHaveClass('focus-visible:ring-2')
    })

    it('should support name attribute for form submission', () => {
      render(<Input name="username" aria-label="Username" />)
      expect(screen.getByLabelText('Username')).toHaveAttribute('name', 'username')
    })

    it('should support id attribute', () => {
      render(<Input id="email-input" aria-label="Email" />)
      expect(screen.getByLabelText('Email')).toHaveAttribute('id', 'email-input')
    })
  })

  describe('Styling', () => {
    it('should have proper border styles', () => {
      render(<Input aria-label="Styled" />)
      const input = screen.getByLabelText('Styled')
      expect(input).toHaveClass('border-2', 'border-grey-300')
    })

    it('should have rounded corners', () => {
      render(<Input aria-label="Rounded" />)
      expect(screen.getByLabelText('Rounded')).toHaveClass('rounded-md')
    })

    it('should have proper padding', () => {
      render(<Input aria-label="Padded" />)
      const input = screen.getByLabelText('Padded')
      expect(input).toHaveClass('px-3', 'py-2')
    })

    it('should have proper height', () => {
      render(<Input aria-label="Sized" />)
      expect(screen.getByLabelText('Sized')).toHaveClass('h-10')
    })

    it('should support full width', () => {
      render(<Input aria-label="Full width" />)
      expect(screen.getByLabelText('Full width')).toHaveClass('w-full')
    })
  })

  describe('Validation States', () => {
    it('should have error state styles', () => {
      render(<Input aria-label="Error" />)
      const input = screen.getByLabelText('Error')
      expect(input).toHaveClass('data-invalid:border-error')
    })

    it('should have success state styles', () => {
      render(<Input aria-label="Success" />)
      const input = screen.getByLabelText('Success')
      expect(input).toHaveClass('data-valid:border-success')
    })
  })

  describe('Dark Mode Support', () => {
    it('should have dark mode classes', () => {
      render(<Input aria-label="Dark mode" />)
      const input = screen.getByLabelText('Dark mode')
      expect(input).toHaveClass('dark:bg-grey-900', 'dark:border-grey-700')
    })
  })

  describe('Placeholder Styling', () => {
    it('should have placeholder text color', () => {
      render(<Input placeholder="Placeholder" aria-label="Test" />)
      const input = screen.getByLabelText('Test')
      expect(input).toHaveClass('placeholder:text-grey-500')
    })
  })

  describe('Keyboard Interaction', () => {
    it('should be focusable with keyboard', async () => {
      const user = userEvent.setup()
      render(<Input aria-label="Keyboard" />)
      
      const input = screen.getByLabelText('Keyboard')
      await user.tab()
      
      expect(input).toHaveFocus()
    })

    it('should support tab navigation', async () => {
      const user = userEvent.setup()
      render(
        <>
          <Input aria-label="First" />
          <Input aria-label="Second" />
        </>
      )
      
      await user.tab()
      expect(screen.getByLabelText('First')).toHaveFocus()
      
      await user.tab()
      expect(screen.getByLabelText('Second')).toHaveFocus()
    })
  })

  describe('Readonly State', () => {
    it('should support readonly attribute', () => {
      render(<Input readOnly value="readonly text" aria-label="Readonly" />)
      expect(screen.getByLabelText('Readonly')).toHaveAttribute('readOnly')
    })

    it('should not be editable when readonly', async () => {
      const user = userEvent.setup()
      render(<Input readOnly value="readonly" aria-label="Readonly" />)
      
      const input = screen.getByLabelText('Readonly')
      await user.type(input, 'new text')
      
      expect(input).toHaveValue('readonly')
    })
  })
})
