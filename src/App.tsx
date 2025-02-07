import { Actions } from './components/Actions/Actions'
import { Hand } from './components/Hand/Hand'
import { Header } from './components/Header/Header'
import { Results } from './components/Results/Results'
import { useGameManager } from './hooks/useGameManager/useGameManager'

export function App() {
  const { gameState, addCardToHand, removeCardFromHand } = useGameManager()

  return (
    <div className="max-w-6xl mx-auto">
      <Header />

      <main>
        {/* Hands */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {gameState.hands.map((hand, handIndex) => (
            <Hand
              key={hand.name}
              hand={hand}
              isWinner={handIndex === 0}
              onAddCardClick={() =>
                addCardToHand(
                  handIndex,
                  gameState.deck[
                    Math.floor(Math.random() * gameState.deck.length)
                  ],
                )
              }
              onCardClick={(card) => removeCardFromHand(handIndex, card)}
            />
          ))}
        </div>

        <Results />
      </main>

      <Actions onCompareHandsClick={() => {}} onResetClick={() => {}} />
    </div>
  )
}
