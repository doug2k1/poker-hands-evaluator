import { HAND_SIZE } from '@/constants'
import { Card, CardSuit, CardValue } from '@/types/card'
import { Hand } from '@/types/hand'

const cardValues: CardValue[] = [
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  'J',
  'Q',
  'K',
  'A',
]

const cardSuits: CardSuit[] = ['H', 'D', 'C', 'S']
const cardRankMap = cardValues.reduce(
  (acc, value, index) => ({
    ...acc,
    [value]: index + 2,
  }),
  {} as Record<CardValue, number>,
)

/**
 * Create a card
 */
export function createCard({
  value,
  suit,
}: {
  value: CardValue
  suit: CardSuit
}): Card {
  return {
    value,
    suit,
    rank: cardRankMap[value],
  }
}

/**
 * Create a deck of 52 cards
 */
export function createDeck(): Card[] {
  return cardSuits.flatMap((suit) =>
    cardValues.map((value) => createCard({ value, suit })),
  )
}

/**
 * Check if all hands are full
 */
export const areHandsFull = (hands: Hand[]): boolean => {
  return hands.every((hand) => hand.cards.length >= HAND_SIZE)
}
