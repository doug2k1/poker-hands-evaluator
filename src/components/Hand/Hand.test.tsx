import { createCard } from '@/services/gameService'
import type { Card as CardType } from '@/types/card'
import type { Hand as HandType } from '@/types/hand'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Hand } from './Hand'

describe('Hand', () => {
  const mockCard: CardType = createCard({
    value: 'A',
    suit: 'H',
  })

  const mockHand: HandType = {
    name: 'Hand 1',
    cards: [mockCard],
    rank: {
      name: 'High Card',
      score: 0,
      highCards: [14],
    },
  }

  const onCardClick = vi.fn()
  const onAddCardClick = vi.fn()

  it('renders hand name and cards', () => {
    render(
      <Hand
        hand={mockHand}
        onCardClick={onCardClick}
        onAddCardClick={onAddCardClick}
      />,
    )

    expect(screen.getByText('Hand 1')).toBeInTheDocument()
    expect(screen.getByText('A')).toBeInTheDocument()
  })

  it('shows empty card slot when hand is not full', () => {
    render(
      <Hand
        hand={mockHand}
        onCardClick={onCardClick}
        onAddCardClick={onAddCardClick}
      />,
    )

    expect(screen.getByText('Add Cards')).toBeInTheDocument()
  })

  it('does not show empty card slot when hand is full', () => {
    const fullHand: HandType = {
      ...mockHand,
      cards: [
        createCard({ value: '2', suit: 'H' }),
        createCard({ value: '3', suit: 'H' }),
        createCard({ value: '4', suit: 'H' }),
        createCard({ value: '5', suit: 'H' }),
        createCard({ value: '6', suit: 'H' }),
      ],
    }

    render(
      <Hand
        hand={fullHand}
        onCardClick={onCardClick}
        onAddCardClick={onAddCardClick}
      />,
    )

    expect(screen.queryByText('Add Cards')).not.toBeInTheDocument()
  })

  it('handles card click', () => {
    render(
      <Hand
        hand={mockHand}
        onCardClick={onCardClick}
        onAddCardClick={onAddCardClick}
      />,
    )

    fireEvent.click(screen.getByText('A'))
    expect(onCardClick).toHaveBeenCalledWith(mockCard)
  })

  it('handles add card click', () => {
    render(
      <Hand
        hand={mockHand}
        onCardClick={onCardClick}
        onAddCardClick={onAddCardClick}
      />,
    )

    fireEvent.click(screen.getByText('Add Cards'))
    expect(onAddCardClick).toHaveBeenCalled()
  })

  it('displays winner state', () => {
    render(
      <Hand
        hand={mockHand}
        onCardClick={onCardClick}
        onAddCardClick={onAddCardClick}
        isWinner
      />,
    )

    expect(screen.getByTestId('crown-icon')).toBeInTheDocument()
  })

  it('shows current hand rank', () => {
    render(
      <Hand
        hand={mockHand}
        onCardClick={onCardClick}
        onAddCardClick={onAddCardClick}
      />,
    )

    expect(screen.getByText('High Card')).toBeInTheDocument()
  })
})
