import { HAND_SIZE } from '@/constants'
import { Card as CardType } from '@/types/card'
import { Hand as HandType } from '@/types/hand'
import { cn } from '@/utils/cn'
import { HTMLAttributes } from 'react'
import { Card } from '../Card/Card'
import { EmptyCard } from '../Card/EmptyCard'
import { CrownIcon } from '../icons/CrownIcon'

interface Props extends HTMLAttributes<HTMLDivElement> {
  hand: HandType
  onCardClick: (card: CardType) => void
  onAddCardClick: () => void
  isWinner?: boolean
}

export function Hand({
  hand,
  onCardClick,
  onAddCardClick,
  isWinner,
  ...rest
}: Props) {
  return (
    <div
      className={cn(
        'bg-teal-900 rounded-xl p-6 border-2',
        isWinner
          ? 'border-amber-500 shadow-lg shadow-amber-500/20 scale-[1.02]'
          : 'border-transparent',
      )}
      {...rest}
    >
      <h2 className="text-xl font-semibold mb-4 text-amber-400 flex items-center gap-2">
        {hand.name}
        {isWinner && <CrownIcon className="w-5 h-5" data-testid="crown-icon" />}
      </h2>

      <div className="flex flex-wrap gap-2 mb-6 min-h-[120px]">
        {hand.cards.map((card) => (
          <Card
            key={`${card.value}-${card.suit}`}
            card={card}
            onClick={() => onCardClick(card)}
            removable
          />
        ))}

        {hand.cards.length < HAND_SIZE && (
          <EmptyCard onClick={onAddCardClick} />
        )}
      </div>

      {hand.rank && (
        <div className="text-sm text-gray-400">
          Current Hand: <span className="text-amber-400">{hand.rank.name}</span>
        </div>
      )}
    </div>
  )
}
