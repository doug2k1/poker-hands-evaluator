import { compareRanks, evaluateHand } from '@/services/evaluatorService'
import { areHandsFull } from '@/services/gameService'
import { Card } from '@/types/card'
import { GamePhase } from '@/types/game'
import { Hand } from '@/types/hand'
import { GameState } from './gameReducer'

export const determineGamePhase = (hands: Hand[]): GamePhase => {
  return areHandsFull(hands) ? 'evaluation' : 'card-selection'
}

export const addCardToHand = (
  state: GameState,
  handIndex: number,
  card: Card,
): Pick<GameState, 'hands' | 'deck' | 'phase'> => {
  const updatedHands = state.hands.map((hand, index) =>
    index === handIndex ? { ...hand, cards: [...hand.cards, card] } : hand,
  )

  const updatedDeck = state.deck.map((c) =>
    c.value === card.value && c.suit === card.suit
      ? { ...c, disabled: true }
      : c,
  )

  return {
    hands: updatedHands,
    deck: updatedDeck,
    phase: determineGamePhase(updatedHands),
  }
}

export const removeCardFromHand = (
  state: GameState,
  handIndex: number,
  card: Card,
): Pick<GameState, 'hands' | 'deck' | 'phase'> => {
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

  const updatedDeck = state.deck.map((c) =>
    c.value === card.value && c.suit === card.suit
      ? { ...c, disabled: false }
      : c,
  )

  return {
    hands: updatedHands,
    deck: updatedDeck,
    phase: determineGamePhase(updatedHands),
  }
}

export const evaluateGameResult = (
  hands: Hand[],
): Pick<GameState, 'hands' | 'winner' | 'phase'> => {
  const updatedHands = hands.map((hand) => ({
    ...hand,
    rank: evaluateHand(hand.cards),
  }))

  const comparison = compareRanks(updatedHands[0].rank, updatedHands[1].rank)
  const winner = comparison > 0 ? 0 : comparison < 0 ? 1 : null

  return {
    hands: updatedHands,
    winner,
    phase: 'results',
  }
}
