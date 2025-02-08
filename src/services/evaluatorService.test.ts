import { Card } from '@/types/card'
import { describe, expect, it } from 'vitest'
import { compareRanks, evaluateHand } from './evaluatorService'
import { createCard } from './gameService'

describe('Evaluator Service', () => {
  describe('evaluateHand', () => {
    it('should throw error if hand does not contain exactly 5 cards', () => {
      const invalidHand: Card[] = [
        createCard({ value: 'A', suit: 'H' }),
        createCard({ value: 'K', suit: 'H' }),
        createCard({ value: 'Q', suit: 'H' }),
      ]

      expect(() => evaluateHand(invalidHand)).toThrow(
        'Hand must contain exactly 5 cards',
      )
    })

    it('should identify Straight Flush', () => {
      const straightFlush: Card[] = [
        createCard({ value: '9', suit: 'H' }),
        createCard({ value: '8', suit: 'H' }),
        createCard({ value: '7', suit: 'H' }),
        createCard({ value: '6', suit: 'H' }),
        createCard({ value: '5', suit: 'H' }),
      ]

      const result = evaluateHand(straightFlush)
      expect(result.name).toBe('Straight Flush')
      expect(result.score).toBe(800)
      expect(result.highCards).toEqual([9])
    })

    it('should identify Ace-low Straight Flush', () => {
      const straightFlush: Card[] = [
        createCard({ value: '5', suit: 'H' }),
        createCard({ value: '4', suit: 'H' }),
        createCard({ value: '3', suit: 'H' }),
        createCard({ value: '2', suit: 'H' }),
        createCard({ value: 'A', suit: 'H' }),
      ]

      const result = evaluateHand(straightFlush)
      expect(result.name).toBe('Straight Flush')
      expect(result.score).toBe(800)
      expect(result.highCards).toEqual([14])
    })

    it('should identify Four of a Kind', () => {
      const fourOfAKind: Card[] = [
        createCard({ value: '8', suit: 'H' }),
        createCard({ value: '8', suit: 'D' }),
        createCard({ value: '8', suit: 'C' }),
        createCard({ value: '8', suit: 'S' }),
        createCard({ value: 'K', suit: 'H' }),
      ]

      const result = evaluateHand(fourOfAKind)
      expect(result.name).toBe('Four of a Kind')
      expect(result.score).toBe(700)
      expect(result.highCards).toEqual([8, 13])
    })

    it('should identify Full House', () => {
      const fullHouse: Card[] = [
        createCard({ value: '8', suit: 'H' }),
        createCard({ value: '8', suit: 'D' }),
        createCard({ value: '8', suit: 'C' }),
        createCard({ value: 'K', suit: 'H' }),
        createCard({ value: 'K', suit: 'D' }),
      ]

      const result = evaluateHand(fullHouse)
      expect(result.name).toBe('Full House')
      expect(result.score).toBe(600)
      expect(result.highCards).toEqual([8, 13])
    })

    it('should identify Flush', () => {
      const flush: Card[] = [
        createCard({ value: 'A', suit: 'H' }),
        createCard({ value: 'J', suit: 'H' }),
        createCard({ value: '8', suit: 'H' }),
        createCard({ value: '6', suit: 'H' }),
        createCard({ value: '3', suit: 'H' }),
      ]

      const result = evaluateHand(flush)
      expect(result.name).toBe('Flush')
      expect(result.score).toBe(500)
      expect(result.highCards).toEqual([14, 11, 8, 6, 3])
    })

    it('should identify Straight', () => {
      const straight: Card[] = [
        createCard({ value: '9', suit: 'H' }),
        createCard({ value: '8', suit: 'D' }),
        createCard({ value: '7', suit: 'C' }),
        createCard({ value: '6', suit: 'S' }),
        createCard({ value: '5', suit: 'H' }),
      ]

      const result = evaluateHand(straight)
      expect(result.name).toBe('Straight')
      expect(result.score).toBe(400)
      expect(result.highCards).toEqual([9])
    })

    it('should identify Ace-low Straight', () => {
      const straight: Card[] = [
        createCard({ value: '5', suit: 'H' }),
        createCard({ value: '4', suit: 'D' }),
        createCard({ value: '3', suit: 'C' }),
        createCard({ value: '2', suit: 'S' }),
        createCard({ value: 'A', suit: 'H' }),
      ]

      const result = evaluateHand(straight)
      expect(result.name).toBe('Straight')
      expect(result.score).toBe(400)
      expect(result.highCards).toEqual([14])
    })

    it('should identify Three of a Kind', () => {
      const threeOfAKind: Card[] = [
        createCard({ value: '8', suit: 'H' }),
        createCard({ value: '8', suit: 'D' }),
        createCard({ value: '8', suit: 'C' }),
        createCard({ value: 'K', suit: 'H' }),
        createCard({ value: 'Q', suit: 'D' }),
      ]

      const result = evaluateHand(threeOfAKind)
      expect(result.name).toBe('Three of a Kind')
      expect(result.score).toBe(300)
      expect(result.highCards).toEqual([8, 13, 12])
    })

    it('should identify Two Pair', () => {
      const twoPair: Card[] = [
        createCard({ value: '8', suit: 'H' }),
        createCard({ value: '8', suit: 'D' }),
        createCard({ value: 'K', suit: 'C' }),
        createCard({ value: 'K', suit: 'H' }),
        createCard({ value: 'Q', suit: 'D' }),
      ]

      const result = evaluateHand(twoPair)
      expect(result.name).toBe('Two Pair')
      expect(result.score).toBe(200)
      expect(result.highCards).toEqual([13, 8, 12])
    })

    it('should identify Pair', () => {
      const pair: Card[] = [
        createCard({ value: '8', suit: 'H' }),
        createCard({ value: '8', suit: 'D' }),
        createCard({ value: 'K', suit: 'C' }),
        createCard({ value: 'Q', suit: 'H' }),
        createCard({ value: 'J', suit: 'D' }),
      ]

      const result = evaluateHand(pair)
      expect(result.name).toBe('Pair')
      expect(result.score).toBe(100)
      expect(result.highCards).toEqual([8, 13, 12, 11])
    })

    it('should identify High Card', () => {
      const highCard: Card[] = [
        createCard({ value: 'A', suit: 'H' }),
        createCard({ value: 'J', suit: 'D' }),
        createCard({ value: '8', suit: 'C' }),
        createCard({ value: '6', suit: 'H' }),
        createCard({ value: '3', suit: 'D' }),
      ]

      const result = evaluateHand(highCard)
      expect(result.name).toBe('High Card')
      expect(result.score).toBe(0)
      expect(result.highCards).toEqual([14, 11, 8, 6, 3])
    })
  })

  describe('compareRanks', () => {
    it('should correctly compare hands of different ranks', () => {
      const straightFlush = evaluateHand([
        createCard({ value: '9', suit: 'H' }),
        createCard({ value: '8', suit: 'H' }),
        createCard({ value: '7', suit: 'H' }),
        createCard({ value: '6', suit: 'H' }),
        createCard({ value: '5', suit: 'H' }),
      ])

      const fourOfAKind = evaluateHand([
        createCard({ value: '8', suit: 'H' }),
        createCard({ value: '8', suit: 'D' }),
        createCard({ value: '8', suit: 'C' }),
        createCard({ value: '8', suit: 'S' }),
        createCard({ value: 'K', suit: 'H' }),
      ])

      expect(compareRanks(straightFlush, fourOfAKind)).toBeGreaterThan(0)
      expect(compareRanks(fourOfAKind, straightFlush)).toBeLessThan(0)
    })

    it('should correctly compare hands of same rank using high cards', () => {
      const highPair = evaluateHand([
        createCard({ value: 'K', suit: 'H' }),
        createCard({ value: 'K', suit: 'D' }),
        createCard({ value: 'Q', suit: 'C' }),
        createCard({ value: 'J', suit: 'H' }),
        createCard({ value: '9', suit: 'D' }),
      ])

      const lowPair = evaluateHand([
        createCard({ value: 'Q', suit: 'H' }),
        createCard({ value: 'Q', suit: 'D' }),
        createCard({ value: 'K', suit: 'C' }),
        createCard({ value: 'J', suit: 'H' }),
        createCard({ value: '9', suit: 'D' }),
      ])

      expect(compareRanks(highPair, lowPair)).toBeGreaterThan(0)
      expect(compareRanks(lowPair, highPair)).toBeLessThan(0)
    })

    it('should identify equal hands', () => {
      const hand1 = evaluateHand([
        createCard({ value: 'K', suit: 'H' }),
        createCard({ value: 'K', suit: 'D' }),
        createCard({ value: 'Q', suit: 'C' }),
        createCard({ value: 'J', suit: 'H' }),
        createCard({ value: '9', suit: 'D' }),
      ])

      const hand2 = evaluateHand([
        createCard({ value: 'K', suit: 'S' }),
        createCard({ value: 'K', suit: 'C' }),
        createCard({ value: 'Q', suit: 'D' }),
        createCard({ value: 'J', suit: 'S' }),
        createCard({ value: '9', suit: 'H' }),
      ])

      expect(compareRanks(hand1, hand2)).toBe(0)
    })
  })
})
