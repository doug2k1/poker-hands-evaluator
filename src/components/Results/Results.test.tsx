import type { Hand } from '@/types/hand'
import type { Rank } from '@/types/rank'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Results } from './Results'

describe('Results', () => {
  const mockRank: Rank = {
    name: 'Full House',
    score: 7,
    highCards: [14, 13],
  }

  const mockHands: Hand[] = [
    {
      name: 'Player 1',
      cards: [],
      rank: mockRank,
    },
    {
      name: 'Player 2',
      cards: [],
      rank: {
        name: 'Two Pair',
        score: 3,
        highCards: [10, 8],
      },
    },
  ]

  it('displays winner when there is one', () => {
    render(<Results winner={0} hands={mockHands} />)

    expect(screen.getByText('Player 1 Wins!')).toBeInTheDocument()
    expect(screen.getByText(/full house/i)).toBeInTheDocument()
  })

  it('displays tie message when there is no winner', () => {
    render(<Results winner={null} hands={mockHands} />)

    expect(screen.getByText("It's a tie!")).toBeInTheDocument()
    expect(screen.queryByText(/with a/i)).not.toBeInTheDocument()
  })

  it('shows trophy icon when there is a winner', () => {
    render(<Results winner={0} hands={mockHands} />)

    expect(screen.getByTestId('trophy-icon')).toBeInTheDocument()
  })

  it('does not show trophy icon when there is a tie', () => {
    render(<Results winner={null} hands={mockHands} />)

    expect(screen.queryByTestId('trophy-icon')).not.toBeInTheDocument()
  })
})
