# Poker Hands Evaluator

## Data Structures

```ts
type CardSuit = 'Hearts' | 'Diamonds' | 'Clubs' | 'Spades'
type CardValue =
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | 'J'
  | 'Q'
  | 'K'
  | 'A'

type GameState = 'card-selection' | 'evaluation' | 'results'

interface Card {
  value: CardValue
  suit: CardSuit
}

interface Hand {
  cards: Card[]
}

interface Player {
  name: string
  hand: Hand
}

interface Game {
  players: Player[]
  deck: Card[]
  state: GameState
}
```

## Game States

- `card-selection`: Players are selecting their cards and building their hands.
- `evaluation`: The cards are evaluated and the winner is determined.
- `results`: The results are displayed.

## Modules

### Game

Game module is responsible for managing the game state and rules.
