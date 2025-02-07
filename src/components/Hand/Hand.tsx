import { HAND_SIZE } from '@/services/constants'
import { Card as CardType } from '@/types/card'
import { Hand as HandType } from '@/types/hand'
import { cn } from '@/utils/cn'
import { Card } from '../Card/Card'
import { EmptyCard } from '../Card/EmptyCard'

interface Props {
  hand: HandType
  onCardClick: (card: CardType) => void
  onAddCardClick: () => void
  isWinner?: boolean
}

export function Hand({ hand, onCardClick, onAddCardClick, isWinner }: Props) {
  return (
    <div
      className={cn(
        'bg-teal-900 rounded-xl p-6 border-2 transition-all duration-300',
        isWinner
          ? 'border-amber-500 shadow-lg shadow-amber-500/20 scale-[1.02]'
          : 'border-transparent',
      )}
    >
      <h2 className="text-xl font-semibold mb-4 text-amber-400 flex items-center gap-2">
        {hand.name}
        {isWinner && <span className="text-2xl">👑</span>}
      </h2>

      <div className="flex flex-wrap gap-2 mb-6 min-h-[120px]">
        {hand.cards.map((card) => (
          <Card
            key={`${card.value}-${card.suit}`}
            card={card}
            onClick={() => onCardClick(card)}
          />
        ))}

        {hand.cards.length < HAND_SIZE && (
          <EmptyCard onClick={onAddCardClick} />
        )}
      </div>
    </div>

    // <div>
    //   <h3>{hand.name}</h3>
    //   <div className="flex flex-wrap gap-2">
    //     {hand.cards.map((card) => (
    //       <Card
    //         key={card.value}
    //         card={card}
    //         onClick={() => onCardClick(card)}
    //       />
    //     ))}

    //     {hand.cards.length < HAND_SIZE && (
    //       <button onClick={onAddCardClick}>Add Card</button>
    //     )}
    //   </div>
    // </div>
  )
}
