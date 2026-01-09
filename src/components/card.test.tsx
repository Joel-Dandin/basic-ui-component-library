import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@/test/test-utils'
import userEvent from '@testing-library/user-event'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './card'

describe('Card', () => {
  describe('Card Component', () => {
    it('should render card with children', () => {
      render(<Card>Card content</Card>)
      expect(screen.getByText('Card content')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
      const { container } = render(<Card className="custom-class">Content</Card>)
      const card = container.firstChild
      expect(card).toHaveClass('custom-class')
    })

    it('should forward ref', () => {
      const ref = vi.fn()
      render(<Card ref={ref}>Content</Card>)
      expect(ref).toHaveBeenCalled()
    })

    it('should render with default variant', () => {
      const { container } = render(<Card>Content</Card>)
      const card = container.firstChild
      expect(card).toHaveClass('border')
    })

    it('should render with interactive variant', () => {
      const { container } = render(<Card variant="interactive">Content</Card>)
      const card = container.firstChild
      expect(card).toHaveClass('cursor-pointer')
    })

    it('should render with elevated variant', () => {
      const { container } = render(<Card variant="elevated">Content</Card>)
      const card = container.firstChild
      expect(card).toHaveClass('shadow-elevation2')
    })

    it('should support different padding sizes', () => {
      const { container: small } = render(<Card padding="sm">Content</Card>)
      const { container: medium } = render(<Card padding="md">Content</Card>)
      const { container: large } = render(<Card padding="lg">Content</Card>)
      
      expect(small.firstChild).toHaveClass('p-4')
      expect(medium.firstChild).toHaveClass('p-6')
      expect(large.firstChild).toHaveClass('p-8')
    })

    it('should support no padding', () => {
      const { container } = render(<Card padding="none">Content</Card>)
      expect(container.firstChild).not.toHaveClass('p-4', 'p-6', 'p-8')
    })

    it('should have proper rounded corners', () => {
      const { container } = render(<Card>Content</Card>)
      expect(container.firstChild).toHaveClass('rounded-md')
    })

    it('should have transition classes', () => {
      const { container } = render(<Card>Content</Card>)
      expect(container.firstChild).toHaveClass('transition-all', 'duration-200')
    })
  })

  describe('CardHeader Component', () => {
    it('should render header with children', () => {
      render(
        <Card>
          <CardHeader>Header content</CardHeader>
        </Card>
      )
      expect(screen.getByText('Header content')).toBeInTheDocument()
    })

    it('should apply proper layout classes', () => {
      const { container } = render(
        <Card>
          <CardHeader>Header</CardHeader>
        </Card>
      )
      const header = container.querySelector('.flex.flex-col')
      expect(header).toBeInTheDocument()
      expect(header).toHaveClass('space-y-1.5')
    })

    it('should support custom className', () => {
      const { container } = render(
        <Card>
          <CardHeader className="custom-header">Header</CardHeader>
        </Card>
      )
      const header = container.querySelector('.custom-header')
      expect(header).toBeInTheDocument()
      expect(header).toHaveClass('custom-header')
    })
  })

  describe('CardTitle Component', () => {
    it('should render as h3 element', () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
          </CardHeader>
        </Card>
      )
      const title = screen.getByText('Card Title')
      expect(title.tagName).toBe('H3')
    })

    it('should have proper typography classes', () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
          </CardHeader>
        </Card>
      )
      const title = screen.getByText('Card Title')
      expect(title).toHaveClass('text-headline-s', 'font-semibold')
    })

    it('should support custom className', () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle className="custom-title">Title</CardTitle>
          </CardHeader>
        </Card>
      )
      const title = screen.getByText('Title')
      expect(title).toHaveClass('custom-title')
    })
  })

  describe('CardDescription Component', () => {
    it('should render as paragraph element', () => {
      render(
        <Card>
          <CardHeader>
            <CardDescription>Description text</CardDescription>
          </CardHeader>
        </Card>
      )
      const description = screen.getByText('Description text')
      expect(description.tagName).toBe('P')
    })

    it('should have muted text color', () => {
      render(
        <Card>
          <CardHeader>
            <CardDescription>Description</CardDescription>
          </CardHeader>
        </Card>
      )
      const description = screen.getByText('Description')
      expect(description).toHaveClass('text-grey-600')
    })

    it('should support custom className', () => {
      render(
        <Card>
          <CardHeader>
            <CardDescription className="custom-desc">Description</CardDescription>
          </CardHeader>
        </Card>
      )
      const description = screen.getByText('Description')
      expect(description).toHaveClass('custom-desc')
    })
  })

  describe('CardContent Component', () => {
    it('should render content with children', () => {
      render(
        <Card>
          <CardContent>Content text</CardContent>
        </Card>
      )
      expect(screen.getByText('Content text')).toBeInTheDocument()
    })

    it('should have top padding', () => {
      const { container } = render(
        <Card>
          <CardContent>Content</CardContent>
        </Card>
      )
      const content = screen.getByText('Content')
      expect(content).toHaveClass('pt-4')
    })

    it('should support custom className', () => {
      render(
        <Card>
          <CardContent className="custom-content">Content</CardContent>
        </Card>
      )
      const content = screen.getByText('Content')
      expect(content).toHaveClass('custom-content')
    })
  })

  describe('CardFooter Component', () => {
    it('should render footer with children', () => {
      render(
        <Card>
          <CardFooter>Footer content</CardFooter>
        </Card>
      )
      expect(screen.getByText('Footer content')).toBeInTheDocument()
    })

    it('should have flexbox layout', () => {
      const { container } = render(
        <Card>
          <CardFooter>Footer</CardFooter>
        </Card>
      )
      const footer = screen.getByText('Footer')
      expect(footer).toHaveClass('flex', 'items-center', 'pt-4')
    })

    it('should support custom className', () => {
      render(
        <Card>
          <CardFooter className="custom-footer">Footer</CardFooter>
        </Card>
      )
      const footer = screen.getByText('Footer')
      expect(footer).toHaveClass('custom-footer')
    })
  })

  describe('Complete Card Structure', () => {
    it('should render complete card with all sections', () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>Title</CardTitle>
            <CardDescription>Description</CardDescription>
          </CardHeader>
          <CardContent>Main content</CardContent>
          <CardFooter>Footer actions</CardFooter>
        </Card>
      )
      
      expect(screen.getByText('Title')).toBeInTheDocument()
      expect(screen.getByText('Description')).toBeInTheDocument()
      expect(screen.getByText('Main content')).toBeInTheDocument()
      expect(screen.getByText('Footer actions')).toBeInTheDocument()
    })
  })

  describe('Interactive Variant', () => {
    it('should handle click when interactive', async () => {
      const handleClick = vi.fn()
      const user = userEvent.setup()
      
      render(
        <Card variant="interactive" onClick={handleClick}>
          Clickable card
        </Card>
      )
      
      await user.click(screen.getByText('Clickable card'))
      expect(handleClick).toHaveBeenCalled()
    })

    it('should have hover effects on interactive variant', () => {
      const { container } = render(
        <Card variant="interactive">Content</Card>
      )
      const card = container.firstChild
      expect(card).toHaveClass('hover:shadow-elevation2')
    })

    it('should have focus styles on interactive variant', () => {
      const { container } = render(
        <Card variant="interactive">Content</Card>
      )
      const card = container.firstChild
      expect(card).toHaveClass('focus-within:outline-2')
    })
  })

  describe('Dark Mode Support', () => {
    it('should have dark mode classes', () => {
      const { container } = render(<Card>Content</Card>)
      const card = container.firstChild
      expect(card).toHaveClass('dark:bg-grey-900', 'dark:border-grey-700')
    })
  })
})
