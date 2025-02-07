import { Card as CardType } from '@/types/card'
import { HiOutlineTrash } from 'react-icons/hi'
import { CardSuit } from './CardSuit'

interface Props {
  card: CardType
  onClick: (card: CardType) => void
}

export function Card({ card, onClick }: Props) {
  return (
    <button
      className="relative w-20 h-32 bg-white rounded-lg text-black flex flex-col items-center justify-between p-2 cursor-pointer hover:rotate-5 transition-all group"
      onClick={() => onClick(card)}
    >
      <CardSuit suit={card.suit} />
      <span className="text-2xl font-bold">{card.value}</span>
      <CardSuit
        suit={card.suit}
        className="group-hover:opacity-0 transition-opacity"
      />

      {/* Delete indicator overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 flex items-end justify-center transition-all rounded-lg">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center pb-2 text-red-600">
          <HiOutlineTrash size={24} />
          <span className="text-xs font-medium">Remove</span>
        </div>
      </div>
    </button>
  )
}
