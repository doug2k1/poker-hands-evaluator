import { createDeck } from '@/services/gameService'
import { Card } from '@/types/card'
import { GamePhase } from '@/types/game'
import { Hand } from '@/types/hand'
import {
  addCardToHand,
  evaluateGameResult,
  removeCardFromHand,
} from './selectors'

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
      const updates = addCardToHand(state, handIndex, card)

      return { ...state, ...updates }
    }

    case 'REMOVE_CARD_FROM_HAND': {
      const { handIndex, card } = action
      const updates = removeCardFromHand(state, handIndex, card)

      return { ...state, ...updates }
    }

    case 'EVALUATE_HANDS': {
      const updates = evaluateGameResult(state.hands)

      return { ...state, ...updates }
    }

    case 'RESET_GAME': {
      return initialGameState
    }
  }
}
