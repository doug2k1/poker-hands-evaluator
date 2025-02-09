import { Card as CardType } from '@/types/card'
import { cn } from '@/utils/cn'
import { CardSuit } from './CardSuit'

interface Props {
  card: CardType
  onClick: (card: CardType) => void
  removable?: boolean
}

export function Card({ card, onClick, removable = false }: Props) {
  return (
    <button
      className={cn(
        'relative w-20 h-32 bg-white rounded-lg text-black flex flex-col items-center justify-between p-2 group',
        card.disabled && 'opacity-30',
        !card.disabled &&
          'hover:translate-y-[-5px] cursor-pointer transition-transform',
      )}
      onClick={() => onClick(card)}
      disabled={card.disabled}
      data-testid={`card-${card.value}-${card.suit}`}
    >
      <CardSuit suit={card.suit} />
      <span className="text-2xl font-bold">{card.value}</span>
      <CardSuit
        suit={card.suit}
        className={cn(removable && 'group-hover:opacity-0')}
      />

      {/* Delete indicator overlay */}
      {removable && (
        <div className="absolute inset-0 flex items-end justify-center rounded-lg">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center pb-2 text-red-600">
            <span className="text-xs font-medium">Remove</span>
          </div>
        </div>
      )}
    </button>
  )
}
