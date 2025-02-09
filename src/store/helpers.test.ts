import { createCard } from '@/services/gameService'
import { Card } from '@/types/card'
import { Hand } from '@/types/hand'
import { describe, expect, it } from 'vitest'
import { GameState } from './gameReducer'
import {
  addCardToHand,
  determineGamePhase,
  evaluateGameResult,
  removeCardFromHand,
} from './helpers'

describe('Game Reducer helpers', () => {
  describe('determineGamePhase', () => {
    it('should return evaluation when all hands are full', () => {
      const hands: Hand[] = [
        {
          name: 'Hand 1',
          cards: [
            createCard({ value: '2', suit: 'H' }),
            createCard({ value: '3', suit: 'H' }),
            createCard({ value: '4', suit: 'H' }),
            createCard({ value: '5', suit: 'H' }),
            createCard({ value: '6', suit: 'H' }),
          ],
          rank: null,
        },
        {
          name: 'Hand 2',
          cards: [
            createCard({ value: '7', suit: 'H' }),
            createCard({ value: '8', suit: 'H' }),
            createCard({ value: '9', suit: 'H' }),
            createCard({ value: '10', suit: 'H' }),
            createCard({ value: 'J', suit: 'H' }),
          ],
          rank: null,
        },
      ]

      expect(determineGamePhase(hands)).toBe('evaluation')
    })

    it('should return card-selection when hands are not full', () => {
      const hands: Hand[] = [
        {
          name: 'Hand 1',
          cards: [
            createCard({ value: '2', suit: 'H' }),
            createCard({ value: '3', suit: 'H' }),
          ],
          rank: null,
        },
        {
          name: 'Hand 2',
          cards: [
            createCard({ value: '7', suit: 'H' }),
            createCard({ value: '8', suit: 'H' }),
          ],
          rank: null,
        },
      ]

      expect(determineGamePhase(hands)).toBe('card-selection')
    })
  })

  describe('addCardToHand', () => {
    const initialState: GameState = {
      phase: 'card-selection',
      hands: [
        { name: 'Hand 1', cards: [], rank: null },
        { name: 'Hand 2', cards: [], rank: null },
      ],
      deck: [
        { ...createCard({ value: '2', suit: 'H' }), disabled: false },
        { ...createCard({ value: '3', suit: 'H' }), disabled: false },
      ],
      winner: null,
    }

    it('should add card to specified hand and disable it in deck', () => {
      const card: Card = {
        ...createCard({ value: '2', suit: 'H' }),
        disabled: false,
      }
      const result = addCardToHand(initialState, 0, card)

      expect(result.hands[0].cards).toHaveLength(1)
      expect(result.hands[0].cards[0]).toEqual(card)
      expect(
        result.deck.find((c) => c.value === '2' && c.suit === 'H')?.disabled,
      ).toBe(true)
      expect(result.phase).toBe('card-selection')
    })

    it('should not modify other hands', () => {
      const card: Card = {
        ...createCard({ value: '2', suit: 'H' }),
        disabled: false,
      }
      const result = addCardToHand(initialState, 0, card)

      expect(result.hands[1].cards).toHaveLength(0)
    })
  })

  describe('removeCardFromHand', () => {
    const initialState: GameState = {
      phase: 'card-selection',
      hands: [
        {
          name: 'Hand 1',
          cards: [
            { ...createCard({ value: '2', suit: 'H' }), disabled: false },
          ],
          rank: null,
        },
        { name: 'Hand 2', cards: [], rank: null },
      ],
      deck: [
        { ...createCard({ value: '2', suit: 'H' }), disabled: true },
        { ...createCard({ value: '3', suit: 'H' }), disabled: false },
      ],
      winner: null,
    }

    it('should remove card from specified hand and enable it in deck', () => {
      const card: Card = {
        ...createCard({ value: '2', suit: 'H' }),
        disabled: true,
      }
      const result = removeCardFromHand(initialState, 0, card)

      expect(result.hands[0].cards).toHaveLength(0)
      expect(
        result.deck.find((c) => c.value === '2' && c.suit === 'H')?.disabled,
      ).toBe(false)
      expect(result.phase).toBe('card-selection')
    })

    it('should not modify other hands', () => {
      const card: Card = {
        ...createCard({ value: '2', suit: 'H' }),
        disabled: true,
      }
      const result = removeCardFromHand(initialState, 0, card)

      expect(result.hands[1].cards).toHaveLength(0)
    })
  })

  describe('evaluateGameResult', () => {
    it('should evaluate hands and determine winner when hand 1 wins', () => {
      const hands: Hand[] = [
        {
          name: 'Hand 1',
          cards: [
            createCard({ value: '10', suit: 'H' }),
            createCard({ value: 'J', suit: 'H' }),
            createCard({ value: 'Q', suit: 'H' }),
            createCard({ value: 'K', suit: 'H' }),
            createCard({ value: 'A', suit: 'H' }),
          ],
          rank: null,
        },
        {
          name: 'Hand 2',
          cards: [
            createCard({ value: '2', suit: 'H' }),
            createCard({ value: '3', suit: 'H' }),
            createCard({ value: '4', suit: 'H' }),
            createCard({ value: '5', suit: 'H' }),
            createCard({ value: '6', suit: 'H' }),
          ],
          rank: null,
        },
      ]

      const result = evaluateGameResult(hands)

      expect(result.hands[0].rank).not.toBeNull()
      expect(result.hands[1].rank).not.toBeNull()
      expect(result.winner).toBe(0)
      expect(result.phase).toBe('results')
    })

    it('should evaluate hands and determine winner when hand 2 wins', () => {
      const hands: Hand[] = [
        {
          name: 'Hand 1',
          cards: [
            createCard({ value: '2', suit: 'H' }),
            createCard({ value: '3', suit: 'H' }),
            createCard({ value: '4', suit: 'H' }),
            createCard({ value: '5', suit: 'H' }),
            createCard({ value: '6', suit: 'H' }),
          ],
          rank: null,
        },
        {
          name: 'Hand 2',
          cards: [
            createCard({ value: '10', suit: 'H' }),
            createCard({ value: 'J', suit: 'H' }),
            createCard({ value: 'Q', suit: 'H' }),
            createCard({ value: 'K', suit: 'H' }),
            createCard({ value: 'A', suit: 'H' }),
          ],
          rank: null,
        },
      ]

      const result = evaluateGameResult(hands)

      expect(result.hands[0].rank).not.toBeNull()
      expect(result.hands[1].rank).not.toBeNull()
      expect(result.winner).toBe(1)
      expect(result.phase).toBe('results')
    })

    it('should handle tie case', () => {
      const hands: Hand[] = [
        {
          name: 'Hand 1',
          cards: [
            createCard({ value: '10', suit: 'H' }),
            createCard({ value: 'J', suit: 'H' }),
            createCard({ value: 'Q', suit: 'H' }),
            createCard({ value: 'K', suit: 'H' }),
            createCard({ value: 'A', suit: 'H' }),
          ],
          rank: null,
        },
        {
          name: 'Hand 2',
          cards: [
            createCard({ value: '10', suit: 'D' }),
            createCard({ value: 'J', suit: 'D' }),
            createCard({ value: 'Q', suit: 'D' }),
            createCard({ value: 'K', suit: 'D' }),
            createCard({ value: 'A', suit: 'D' }),
          ],
          rank: null,
        },
      ]

      const result = evaluateGameResult(hands)

      expect(result.hands[0].rank).not.toBeNull()
      expect(result.hands[1].rank).not.toBeNull()
      expect(result.winner).toBeNull()
      expect(result.phase).toBe('results')
    })
  })
})
