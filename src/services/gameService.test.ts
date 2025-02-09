import { describe, expect, it } from 'vitest'
import { areHandsFull, createCard, createDeck } from './gameService'

describe('gameService', () => {
  describe('createCard', () => {
    it('should create a card with correct value, suit and rank', () => {
      const card = createCard({ value: 'A', suit: 'H' })
      expect(card).toEqual({
        value: 'A',
        suit: 'H',
        rank: 14,
      })
    })

    it('should create a numeric card with correct rank', () => {
      const card = createCard({ value: '2', suit: 'D' })
      expect(card).toEqual({
        value: '2',
        suit: 'D',
        rank: 2,
      })
    })

    it('should create a face card with correct rank', () => {
      const card = createCard({ value: 'K', suit: 'S' })
      expect(card).toEqual({
        value: 'K',
        suit: 'S',
        rank: 13,
      })
    })
  })

  describe('createDeck', () => {
    it('should create a deck with 52 cards', () => {
      const deck = createDeck()
      expect(deck).toHaveLength(52)
    })

    it('should have 13 cards of each suit', () => {
      const deck = createDeck()
      const hearts = deck.filter((card) => card.suit === 'H')
      const diamonds = deck.filter((card) => card.suit === 'D')
      const clubs = deck.filter((card) => card.suit === 'C')
      const spades = deck.filter((card) => card.suit === 'S')

      expect(hearts).toHaveLength(13)
      expect(diamonds).toHaveLength(13)
      expect(clubs).toHaveLength(13)
      expect(spades).toHaveLength(13)
    })

    it('should have cards with correct ranks', () => {
      const deck = createDeck()
      const ranks = deck.map((card) => card.rank)

      // Check if we have 4 cards of each rank (one for each suit)
      for (let rank = 2; rank <= 14; rank++) {
        expect(ranks.filter((r) => r === rank)).toHaveLength(4)
      }
    })

    it('should have no duplicate cards', () => {
      const deck = createDeck()
      const uniqueCards = new Set(
        deck.map((card) => `${card.value}${card.suit}`),
      )
      expect(uniqueCards.size).toBe(52)
    })
  })

  describe('areHandsFull', () => {
    it('should return true when all hands have 5 cards', () => {
      const hands = [
        {
          name: 'Hand 1',
          cards: Array(5).fill(createCard({ value: 'A', suit: 'H' })),
          rank: null,
        },
        {
          name: 'Hand 2',
          cards: Array(5).fill(createCard({ value: 'K', suit: 'D' })),
          rank: null,
        },
      ]
      expect(areHandsFull(hands)).toBe(true)
    })

    it('should return false when any hand has less than 5 cards', () => {
      const hands = [
        {
          name: 'Hand 1',
          cards: Array(5).fill(createCard({ value: 'A', suit: 'H' })),
          rank: null,
        },
        {
          name: 'Hand 2',
          cards: Array(3).fill(createCard({ value: 'K', suit: 'D' })),
          rank: null,
        },
      ]
      expect(areHandsFull(hands)).toBe(false)
    })
  })
})
