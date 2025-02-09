import { MdAddCircleOutline } from 'react-icons/md'

interface Props {
  onClick: VoidFunction
}

export function EmptyCard({ onClick }: Props) {
  return (
    <button
      className="w-20 h-32 border-2 border-dashed border-gray-400 rounded-lg flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-white transition-colors group"
      onClick={onClick}
    >
      <span className="text-gray-300 group-hover:text-white transition-colors">
        <MdAddCircleOutline />
      </span>
      <span className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors">
        Add Cards
      </span>
    </button>
  )
}
