import { Hand } from '@/types/hand'
import { TrophyIcon } from '../icons/TrophyIcon'

interface Props {
  winner: number | null
  hands: Hand[]
}

export function Results({ winner, hands }: Props) {
  const winnerHand = winner !== null ? hands[winner] : null

  return (
    <div className="mb-8 text-center" data-testid="results">
      <div className="bg-teal-900 rounded-lg p-8 inline-block min-w-[300px]">
        {winnerHand && (
          <TrophyIcon
            className="w-6 h-6 inline-block mb-2"
            data-testid="trophy-icon"
          />
        )}

        <h2 className="text-2xl font-bold text-amber-500 mb-2">
          {winnerHand ? <>{winnerHand?.name} Wins!</> : "It's a tie!"}
        </h2>

        {winnerHand && (
          <p className="text-gray-400">
            with a{' '}
            <span className="text-amber-500 font-semibold">
              {winnerHand?.rank?.name}
            </span>
          </p>
        )}
      </div>
    </div>
  )
}
