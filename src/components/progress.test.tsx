import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Progress } from './progress'

describe('Progress', () => {
  describe('Rendering', () => {
    it('should render progress bar', () => {
      render(<Progress value={50} aria-label="Loading" />)
      expect(screen.getByRole('progressbar')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
      render(<Progress value={50} className="custom-class" aria-label="Loading" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).toHaveClass('custom-class')
    })

    it('should forward ref', () => {
      const ref = vi.fn()
      render(<Progress ref={ref} value={50} aria-label="Loading" />)
      expect(ref).toHaveBeenCalled()
    })
  })

  describe('Value and Progress', () => {
    it('should display progress value', () => {
      render(<Progress value={60} max={100} aria-label="Loading" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).toHaveAttribute('aria-valuenow', '60')
    })

    it('should support max value', () => {
      render(<Progress value={50} max={200} aria-label="Loading" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).toHaveAttribute('aria-valuemax', '200')
    })

    it('should default to max of 100', () => {
      render(<Progress value={50} aria-label="Loading" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).toHaveAttribute('aria-valuemax', '100')
    })

    it('should support zero value', () => {
      render(<Progress value={0} aria-label="Loading" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).toHaveAttribute('aria-valuenow', '0')
    })

    it('should support full value', () => {
      render(<Progress value={100} aria-label="Complete" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).toHaveAttribute('aria-valuenow', '100')
    })

    it('should calculate percentage correctly', () => {
      render(<Progress value={75} max={100} aria-label="Loading" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).toHaveAttribute('aria-valuenow', '75')
    })
  })

  describe('Indeterminate State', () => {
    it('should support indeterminate state with null value', () => {
      const { container } = render(<Progress value={null} aria-label="Loading" />)
      const indicator = container.querySelector('[class*="data-indeterminate"]')
      expect(indicator).toBeInTheDocument()
    })

    it('should not have aria-valuenow in indeterminate state', () => {
      render(<Progress value={null} aria-label="Loading" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).not.toHaveAttribute('aria-valuenow')
    })

    it('should animate in indeterminate state', () => {
      const { container } = render(<Progress value={null} aria-label="Loading" />)
      const indicator = container.querySelector('[class*="animate-pulse"]')
      expect(indicator).toBeInTheDocument()
    })
  })

  describe('Accessibility', () => {
    it('should have progressbar role', () => {
      render(<Progress value={50} aria-label="Loading" />)
      expect(screen.getByRole('progressbar')).toBeInTheDocument()
    })

    it('should support aria-label', () => {
      render(<Progress value={50} aria-label="File upload progress" />)
      expect(screen.getByLabelText('File upload progress')).toBeInTheDocument()
    })

    it('should have aria-valuemin of 0', () => {
      render(<Progress value={50} aria-label="Loading" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).toHaveAttribute('aria-valuemin', '0')
    })

    it('should have aria-valuemax', () => {
      render(<Progress value={50} max={100} aria-label="Loading" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).toHaveAttribute('aria-valuemax', '100')
    })

    it('should have aria-valuenow for determinate progress', () => {
      render(<Progress value={75} aria-label="Loading" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).toHaveAttribute('aria-valuenow', '75')
    })
  })

  describe('Styling', () => {
    it('should have rounded pill shape', () => {
      render(<Progress value={50} aria-label="Loading" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).toHaveClass('rounded-pill')
    })

    it('should have proper height', () => {
      render(<Progress value={50} aria-label="Loading" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).toHaveClass('h-2')
    })

    it('should be full width', () => {
      render(<Progress value={50} aria-label="Loading" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).toHaveClass('w-full')
    })

    it('should have background color', () => {
      render(<Progress value={50} aria-label="Loading" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).toHaveClass('bg-grey-300')
    })

    it('should support dark mode', () => {
      render(<Progress value={50} aria-label="Loading" />)
      const progress = screen.getByRole('progressbar')
      expect(progress).toHaveClass('dark:bg-grey-700')
    })

    it('should have smooth transition', () => {
      const { container } = render(<Progress value={50} aria-label="Loading" />)
      const indicator = container.querySelector('[class*="transition-all"]')
      expect(indicator).toHaveClass('duration-300', 'ease-in-out')
    })

    it('should support custom indicator className', () => {
      const { container } = render(
        <Progress value={50} indicatorClassName="custom-indicator" aria-label="Loading" />
      )
      const indicator = container.querySelector('.custom-indicator')
      expect(indicator).toBeInTheDocument()
    })
  })

  describe('Visual Indicator', () => {
    it('should render indicator with accent color', () => {
      const { container } = render(<Progress value={50} aria-label="Loading" />)
      const indicator = container.querySelector('[class*="bg-brand-accent"]')
      expect(indicator).toBeInTheDocument()
    })

    it('should have proper indicator structure', () => {
      const { container } = render(<Progress value={75} aria-label="Loading" />)
      const track = container.querySelector('[class*="h-full w-full"]')
      expect(track).toBeInTheDocument()
    })
  })
})
