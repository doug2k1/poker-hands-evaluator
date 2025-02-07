import { HAND_SIZE } from '@/services/constants'
import { compareRanks, evaluateHand } from '@/services/evaluatorService'
import { createDeck } from '@/services/gameService'
import { Card } from '@/types/card'
import { GamePhase } from '@/types/game'
import { Hand } from '@/types/hand'

export interface GameState {
  phase: GamePhase
  hands: Hand[]
  deck: Card[]
  winner: number | null
}

export type GameAction =
  | { type: 'ADD_CARD_TO_HAND'; handIndex: number; card: Card }
  | { type: 'REMOVE_CARD_FROM_HAND'; handIndex: number; card: Card }
  | { type: 'EVALUATE_HANDS' }
  | { type: 'RESET_GAME' }

export const initialGameState: GameState = {
  phase: 'card-selection',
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
  winner: null,
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'ADD_CARD_TO_HAND': {
      const { handIndex, card } = action
      const updatedHands = state.hands.map((hand, index) =>
        index === handIndex ? { ...hand, cards: [...hand.cards, card] } : hand,
      )
      const handsFull = updatedHands.every(
        (hand) => hand.cards.length >= HAND_SIZE,
      )

      return {
        ...state,
        hands: updatedHands,
        deck: state.deck.map((c) =>
          c.value === card.value && c.suit === card.suit
            ? { ...c, disabled: true }
            : c,
        ),
        phase: handsFull ? 'evaluation' : 'card-selection',
      }
    }

    case 'REMOVE_CARD_FROM_HAND': {
      const { handIndex, card } = action
      const updatedHands = state.hands.map((hand, index) =>
        index === handIndex
          ? {
              ...hand,
              cards: hand.cards.filter(
                (c) => c.value !== card.value || c.suit !== card.suit,
              ),
            }
          : hand,
      )
      const handsFull = updatedHands.every(
        (hand) => hand.cards.length >= HAND_SIZE,
      )

      return {
        ...state,
        hands: updatedHands,
        deck: state.deck.map((c) =>
          c.value === card.value && c.suit === card.suit
            ? { ...c, disabled: false }
            : c,
        ),
        phase: handsFull ? 'evaluation' : 'card-selection',
      }
    }

    case 'EVALUATE_HANDS': {
      const updatedHands = state.hands.map((hand) => ({
        ...hand,
        rank: evaluateHand(hand.cards),
      }))

      const comparison = compareRanks(
        updatedHands[0].rank,
        updatedHands[1].rank,
      )
      const winner = comparison > 0 ? 0 : comparison < 0 ? 1 : null

      return { ...state, hands: updatedHands, winner, phase: 'results' }
    }

    case 'RESET_GAME': {
      return initialGameState
    }
  }
}
