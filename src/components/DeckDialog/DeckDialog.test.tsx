import { HAND_SIZE } from '@/services/constants'
import type { Card as CardType } from '@/types/card'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DeckDialog } from './DeckDialog'

describe('DeckDialog', () => {
  const mockCards: CardType[] = [
    { value: 'A', suit: 'H', disabled: false, rank: 14 },
    { value: 'K', suit: 'S', disabled: false, rank: 13 },
  ]
  const mockSelectedCards: CardType[] = []
  const onClose = vi.fn()
  const onCardClick = vi.fn()

  it('renders dialog with title and cards', async () => {
    render(
      <DeckDialog
        open={true}
        onClose={onClose}
        cards={mockCards}
        selectedCards={mockSelectedCards}
        title="Test Dialog"
        onCardClick={onCardClick}
      />,
    )

    await waitFor(() => {
      expect(screen.getByText('Test Dialog')).toBeInTheDocument()
      expect(screen.getByText('A')).toBeInTheDocument()
      expect(screen.getByText('K')).toBeInTheDocument()
    })
  })

  it('calls onCardClick when a card is clicked', async () => {
    render(
      <DeckDialog
        open={true}
        onClose={onClose}
        cards={mockCards}
        selectedCards={mockSelectedCards}
        title="Test Dialog"
        onCardClick={onCardClick}
      />,
    )

    await waitFor(() => {
      const cards = screen
        .getByTestId('deck-dialog-cards')
        .querySelectorAll('button')
      fireEvent.click(cards[0])
      expect(onCardClick).toHaveBeenCalledWith(mockCards[0])
    })
  })

  it('closes dialog when max cards are selected', async () => {
    const selectedCards = Array(HAND_SIZE).fill(mockCards[0])
    render(
      <DeckDialog
        open={true}
        onClose={onClose}
        cards={mockCards}
        selectedCards={selectedCards}
        title="Test Dialog"
        onCardClick={onCardClick}
      />,
    )

    await waitFor(() => {
      expect(onClose).toHaveBeenCalled()
    })
  })

  it('closes dialog when close button is clicked', async () => {
    render(
      <DeckDialog
        open={true}
        onClose={onClose}
        cards={mockCards}
        selectedCards={mockSelectedCards}
        title="Test Dialog"
        onCardClick={onCardClick}
      />,
    )

    await waitFor(() => {
      fireEvent.click(screen.getByRole('button', { name: /close/i }))
      expect(onClose).toHaveBeenCalled()
    })
  })
})
