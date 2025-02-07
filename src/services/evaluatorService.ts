import { Card } from '@/types/card'
import { Rank } from '@/types/rank'

// Evaluate a hand of cards
export function evaluateHand(cards: Card[]): Rank {
  if (cards[0].suit === 'H') {
    return {
      name: 'High Card',
      score: 1,
      highCards: [],
    }
  }

  return {
    name: 'No Rank',
    score: 0,
    highCards: [],
  }
}

export function compareRanks(rank1: Rank, rank2: Rank): number {
  if (rank1.score !== rank2.score) {
    return rank1.score - rank2.score
  }

  // Compare high cards if the hands are of the same type
  for (let i = 0; i < rank1.highCards.length; i++) {
    if (rank1.highCards[i] !== rank2.highCards[i]) {
      return rank1.highCards[i] - rank2.highCards[i]
    }
  }

  return 0 // Hands are equal
}
