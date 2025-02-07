import { Hand } from '@/types/hand'
import { Rank } from '@/types/rank'

// Evaluate a hand of cards
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function evaluateHand(hand: Hand): Rank {
  return {
    name: 'No Rank',
    mainRank: 0,
    secondaryRank: 0,
  }
}
