import { cn } from '@/utils/cn'
import { PropsWithChildren } from 'react'

interface Props {
  onClick: () => void
  primary?: boolean
}

export function Button({
  children,
  onClick,
  primary = false,
}: PropsWithChildren<Props>) {
  return (
    <button
      className={cn(
        'bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-8 rounded-lg transition-colors cursor-pointer',
        primary && 'bg-green-600 hover:bg-green-700 text-white',
      )}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
