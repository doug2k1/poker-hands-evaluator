import { HAND_SIZE } from '@/constants'
import { Card as CardType } from '@/types/card'
import {
  CloseButton,
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react'
import { useEffect } from 'react'
import { FaCircleXmark } from 'react-icons/fa6'
import { Card } from '../Card/Card'

interface Props {
  open: boolean
  onClose: () => void
  cards: CardType[]
  selectedCards: CardType[]
  title: string
  onCardClick: (card: CardType) => void
}

export function DeckDialog({
  open,
  onClose,
  cards,
  selectedCards,
  title,
  onCardClick,
}: Props) {
  useEffect(() => {
    if (selectedCards.length >= HAND_SIZE) {
      onClose()
    }
  }, [onClose, selectedCards])

  return (
    <Dialog
      open={open}
      as="div"
      className="relative z-10 focus:outline-none"
      onClose={onClose}
    >
      <DialogBackdrop className="fixed inset-0 bg-black/40" />
      <div className="fixed inset-0 z-10 w-screen max-h-screen p-4 flex items-center justify-center">
        <DialogPanel
          transition
          className="flex flex-col w-full max-h-full max-w-[1220px] mx-auto rounded-xl bg-teal-900 p-6 duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0"
        >
          <div className="flex justify-between items-start">
            <DialogTitle
              as="h3"
              className="mb-6 text-center text-2xl font-bold text-amber-400"
            >
              {title}
            </DialogTitle>

            <CloseButton className="cursor-pointer" aria-label="Close">
              <FaCircleXmark className="w-6 h-6 text-white" />
            </CloseButton>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div
              className="grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))] gap-2 py-4"
              data-testid="deck-dialog-cards"
            >
              {cards.map((card) => (
                <Card
                  key={`${card.value}-${card.suit}`}
                  card={card}
                  onClick={() => onCardClick(card)}
                />
              ))}
            </div>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  )
}
