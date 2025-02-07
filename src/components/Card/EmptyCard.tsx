interface Props {
  onClick: VoidFunction
}

export function EmptyCard({ onClick }: Props) {
  return (
    <button
      className="w-20 h-32 border-2 border-dashed border-gray-400 rounded-lg flex items-center justify-center cursor-pointer hover:border-white transition-all"
      onClick={onClick}
    >
      <span className="text-gray-300">+</span>
    </button>
  )
}
