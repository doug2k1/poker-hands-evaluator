import { GamePhase } from '@/types/game'
import { Button } from './Button'

interface Props {
  onCompareHandsClick: () => void
  onResetClick: () => void
  gamePhase: GamePhase
}

export function Actions({
  onCompareHandsClick,
  onResetClick,
  gamePhase,
}: Props) {
  return (
    <footer className="flex justify-center gap-4">
      {gamePhase === 'evaluation' && (
        <Button onClick={onCompareHandsClick} primary>
          Compare Hands
        </Button>
      )}

      <Button onClick={onResetClick} primary={gamePhase === 'results'}>
        Reset
      </Button>
    </footer>
  )
}
