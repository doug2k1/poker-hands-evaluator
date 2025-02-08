import { Card, CardSuit, CardValue } from '@/types/card'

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

// Create a card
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

// Sort cards by suit and rank
export function sortCards(cards: Card[]): Card[] {
  return cards.sort((a, b) => {
    const aSuitWeight = cardSuits.indexOf(a.suit)
    const bSuitWeight = cardSuits.indexOf(b.suit)

    if (aSuitWeight === bSuitWeight) {
      return a.rank - b.rank
    }

    return aSuitWeight - bSuitWeight
  })
}

// Create a deck of 52 cards
export function createDeck(): Card[] {
  return cardSuits.flatMap((suit) =>
    cardValues.map((value) => createCard({ value, suit })),
  )
}
