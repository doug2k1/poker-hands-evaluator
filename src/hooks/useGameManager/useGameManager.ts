import { createDeck } from '@/services/gameService'
import { Card } from '@/types/card'
import { Hand } from '@/types/hand'
import { useState } from 'react'

interface GameState {
  phase: 'selecting-cards' | 'evaluating-hands' | 'results'
  hands: Hand[]
  deck: Card[]
}

const initialGameState: GameState = {
  phase: 'selecting-cards',
  hands: [
    {
      name: 'Hand 1',
      cards: [],
      rank: null,
    },
    {
      name: 'Hand 2',
      cards: [],
      rank: null,
    },
  ],
  deck: createDeck(),
}

export function useGameManager() {
  const [gameState, setGameState] = useState(initialGameState)

  // Add card to hand and remove from deck
  const addCardToHand = (handIndex: number, card: Card) => {
    setGameState((prev) => ({
      ...prev,
      hands: prev.hands.map((hand, index) =>
        index === handIndex ? { ...hand, cards: [...hand.cards, card] } : hand,
      ),
      deck: prev.deck.map((c) =>
        c.value === card.value && c.suit === card.suit
          ? { ...c, disabled: true }
          : c,
      ),
    }))
  }

  // Remove card from hand and add back to deck
  const removeCardFromHand = (handIndex: number, card: Card) => {
    setGameState((prev) => ({
      ...prev,
      hands: prev.hands.map((hand, index) =>
        index === handIndex
          ? {
              ...hand,
              cards: hand.cards.filter(
                (c) => c.value !== card.value || c.suit !== card.suit,
              ),
            }
          : hand,
      ),
      deck: prev.deck.map((c) =>
        c.value === card.value && c.suit === card.suit
          ? { ...c, disabled: false }
          : c,
      ),
    }))
  }

  return { gameState, addCardToHand, removeCardFromHand }
}
