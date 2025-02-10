import { Card } from '@/types/card'
import { Rank } from '@/types/rank'

/**
 * Summary of Poker hands:
 *
 * 1. Straight Flush: 5 cards in sequence, all of the same suit
 * 2. Four of a Kind: 4 cards of the same rank
 * 3. Full House: 3 cards of one rank, 2 cards of another rank
 * 4. Flush: 5 cards of the same suit, not in sequence
 * 5. Straight: 5 cards in sequence, not all of the same suit
 * 6. Three of a Kind: 3 cards of the same rank
 * 7. Two Pair: 2 cards of one rank, 2 cards of another rank
 * 8. Pair: 2 cards of the same rank
 * 9. High Card: none of the above
 */

/**
 * Count occurrences of each card value
 * @returns: Object with card values as keys and their counts as values
 */
function getValueCounts(cards: Card[]): Record<number, number> {
  const counts: Record<number, number> = {}

  for (const card of cards) {
    counts[card.rank] = (counts[card.rank] || 0) + 1
  }

  return counts
}

/**
 * Check if all cards are of the same suit
 */
function isSameSuit(cards: Card[]): boolean {
  const firstSuit = cards[0].suit

  return cards.every((card) => card.suit === firstSuit)
}

/**
 * Check if cards form a straight
 * @param cards: Array of cards, sorted by rank
 */
function isStraight(cards: Card[]): boolean {
  const ranks = cards.map((card) => card.rank).sort((a, b) => a - b)

  // check for Ace-low straight (A,2,3,4,5)
  if (ranks[0] === 2 && ranks[4] === 14) {
    return ranks.slice(0, 4).every((rank, i) => rank === i + 2)
  }

  // check for normal straight
  return ranks.every((rank, i) => i === 0 || rank === ranks[i - 1] + 1)
}

/**
 * Evaluate a hand of cards
 */
export function evaluateHand(cards: Card[]): Rank {
  if (cards.length !== 5) {
    throw Error('Hand must contain exactly 5 cards')
  }

  const valueCounts = getValueCounts(cards)
  const sortedRanks = Array.from(cards).sort((a, b) => b.rank - a.rank)
  const highCards = sortedRanks.map((card) => card.rank)
  const sameSuit = isSameSuit(cards)
  const straight = isStraight(cards)

  // Straight Flush
  if (straight && sameSuit) {
    return {
      name: 'Straight Flush',
      score: 800,
      highCards: [Math.max(...highCards)],
    }
  }

  // Four of a Kind
  for (const rank in valueCounts) {
    if (valueCounts[rank] === 4) {
      const kicker =
        Object.entries(valueCounts).find(([, count]) => count === 1)?.[0] || '0'

      return {
        name: 'Four of a Kind',
        score: 700,
        highCards: [Number(rank), Number(kicker)],
      }
    }
  }

  // Full House
  const hasThreeOfKind = Object.values(valueCounts).includes(3)
  const hasPair = Object.values(valueCounts).includes(2)

  if (hasThreeOfKind && hasPair) {
    const threeValue =
      Object.entries(valueCounts).find(([, count]) => count === 3)?.[0] || '0'
    const pairValue =
      Object.entries(valueCounts).find(([, count]) => count === 2)?.[0] || '0'

    return {
      name: 'Full House',
      score: 600,
      highCards: [Number(threeValue), Number(pairValue)],
    }
  }

  // Flush
  if (sameSuit) {
    return {
      name: 'Flush',
      score: 500,
      highCards,
    }
  }

  // Straight
  if (straight) {
    return {
      name: 'Straight',
      score: 400,
      highCards: [Math.max(...highCards)],
    }
  }

  // Three of a Kind
  if (hasThreeOfKind) {
    const threeValue =
      Object.entries(valueCounts).find(([, count]) => count === 3)?.[0] || '0'
    const kickers = Object.entries(valueCounts)
      .filter(([, count]) => count === 1)
      .map(([value]) => Number(value))
      .sort((a, b) => b - a)

    return {
      name: 'Three of a Kind',
      score: 300,
      highCards: [Number(threeValue), ...kickers],
    }
  }

  // Two Pair
  const pairs = Object.entries(valueCounts)
    .filter(([, count]) => count === 2)
    .map(([value]) => Number(value))
    .sort((a, b) => b - a)

  if (pairs.length === 2) {
    const kicker =
      Object.entries(valueCounts).find(([, count]) => count === 1)?.[0] || '0'

    return {
      name: 'Two Pair',
      score: 200,
      highCards: [...pairs, Number(kicker)],
    }
  }

  // Pair
  if (hasPair) {
    const pairValue =
      Object.entries(valueCounts).find(([, count]) => count === 2)?.[0] || '0'
    const kickers = Object.entries(valueCounts)
      .filter(([, count]) => count === 1)
      .map(([value]) => Number(value))
      .sort((a, b) => b - a)

    return {
      name: 'Pair',
      score: 100,
      highCards: [Number(pairValue), ...kickers],
    }
  }

  // High Card
  return {
    name: 'High Card',
    score: 0,
    highCards,
  }
}

/**
 * Compare two ranks
 * @returns: > 0 if rank1 is better, < 0 if rank2 is better, 0 if they are equal
 */
export function compareRanks(rank1: Rank, rank2: Rank): number {
  if (rank1.score !== rank2.score) {
    return rank1.score - rank2.score
  }

  // compare high cards if the hands are of the same type
  for (let i = 0; i < rank1.highCards.length; i++) {
    if (rank1.highCards[i] !== rank2.highCards[i]) {
      return rank1.highCards[i] - rank2.highCards[i]
    }
  }

  return 0
}
