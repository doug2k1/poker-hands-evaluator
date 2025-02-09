import type { Card as CardType } from '@/types/card'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Card } from './Card'

describe('Card', () => {
  const mockCard: CardType = {
    value: 'A',
    suit: 'H',
    rank: 14,
    disabled: false,
  }
  const onClick = vi.fn()

  it('renders card with correct value and suit', () => {
    render(<Card card={mockCard} onClick={onClick} />)

    expect(screen.getByText('A')).toBeInTheDocument()
    expect(screen.getByRole('button')).not.toBeDisabled()
  })

  it('handles click events', () => {
    render(<Card card={mockCard} onClick={onClick} />)

    fireEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledWith(mockCard)
  })

  it('shows remove indicator when removable', () => {
    render(<Card card={mockCard} onClick={onClick} removable />)

    expect(screen.getByText('Remove')).toBeInTheDocument()
  })

  it('disables button when card is disabled', () => {
    const disabledCard = { ...mockCard, disabled: true }
    render(<Card card={disabledCard} onClick={onClick} />)

    expect(screen.getByRole('button')).toBeDisabled()
  })
})
