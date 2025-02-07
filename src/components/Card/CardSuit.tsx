import { CardSuit as CardSuitType } from '@/types/card'
import { cn } from '@/utils/cn'
import { ImClubs, ImDiamonds, ImHeart, ImSpades } from 'react-icons/im'

const ICONS: Record<CardSuitType, React.ReactNode> = {
  H: <ImHeart />,
  D: <ImDiamonds />,
  C: <ImClubs />,
  S: <ImSpades />,
}

const COLORS: Record<CardSuitType, string> = {
  H: 'text-red-600',
  D: 'text-red-600',
  C: 'text-black',
  S: 'text-black',
}

interface Props {
  suit: CardSuitType
  className?: string
}

export function CardSuit({ suit, className }: Props) {
  return (
    <span className={cn(COLORS[suit], 'text-lg', className)}>
      {ICONS[suit]}
    </span>
  )
}
