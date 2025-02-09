import { useReducer, useState } from 'react'
import { Actions } from './components/Actions/Actions'
import { DeckDialog } from './components/DeckDialog/DeckDialog'
import { Footer } from './components/Footer/Footer'
import { Hand } from './components/Hand/Hand'
import { Header } from './components/Header/Header'
import { Results } from './components/Results/Results'
import { gameReducer, initialGameState } from './store/gameReducer/gameReducer'

export function App() {
  const [gameState, dispatch] = useReducer(gameReducer, initialGameState)
  const [deckDialogOpen, setDeckDialogOpen] = useState(false)
  const [activeHand, setActiveHand] = useState(0)

  return (
    <div>
      <Header />

      <main className="max-w-6xl mx-auto">
        {/* Hands */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {gameState.hands.map((hand, handIndex) => (
            <Hand
              key={hand.name}
              hand={hand}
              isWinner={gameState.winner === handIndex}
              onAddCardClick={() => {
                setActiveHand(handIndex)
                setDeckDialogOpen(true)
              }}
              onCardClick={(card) =>
                dispatch({
                  type: 'REMOVE_CARD_FROM_HAND',
                  handIndex,
                  card,
                })
              }
              data-testid={`hand-${handIndex}`}
            />
          ))}
        </div>

        {gameState.phase === 'results' && (
          <Results winner={gameState.winner} hands={gameState.hands} />
        )}
      </main>

      <Actions
        onCompareHandsClick={() => dispatch({ type: 'EVALUATE_HANDS' })}
        onResetClick={() => dispatch({ type: 'RESET_GAME' })}
        gamePhase={gameState.phase}
      />

      <Footer />

      <DeckDialog
        open={deckDialogOpen}
        onClose={() => setDeckDialogOpen(false)}
        cards={gameState.deck}
        selectedCards={gameState.hands[activeHand].cards}
        title={`Select cards for ${gameState.hands[activeHand].name}`}
        onCardClick={(card) =>
          dispatch({
            type: 'ADD_CARD_TO_HAND',
            handIndex: activeHand,
            card,
          })
        }
      />
    </div>
  )
}
