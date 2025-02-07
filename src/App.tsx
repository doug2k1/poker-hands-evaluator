import { useState } from 'react'
import { Actions } from './components/Actions/Actions'
import { DeckDialog } from './components/DeckDialog/DeckDialog'
import { Hand } from './components/Hand/Hand'
import { Header } from './components/Header/Header'
import { Results } from './components/Results/Results'
import { useGameManager } from './hooks/useGameManager/useGameManager'
export function App() {
  const { gameState, addCardToHand, removeCardFromHand } = useGameManager()
  const [deckDialogOpen, setDeckDialogOpen] = useState(false)
  const [activeHand, setActiveHand] = useState(0)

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
              onAddCardClick={() => {
                setActiveHand(handIndex)
                setDeckDialogOpen(true)
              }}
              onCardClick={(card) => removeCardFromHand(handIndex, card)}
            />
          ))}
        </div>

        <Results />
      </main>

      <Actions onCompareHandsClick={() => {}} onResetClick={() => {}} />

      <DeckDialog
        open={deckDialogOpen}
        onClose={() => setDeckDialogOpen(false)}
        cards={gameState.deck}
        selectedCards={gameState.hands[activeHand].cards}
        title={`Select cards for ${gameState.hands[activeHand].name}`}
        onCardClick={(card) => addCardToHand(activeHand, card)}
      />
    </div>
  )
}
