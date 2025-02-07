interface Props {
  onCompareHandsClick: () => void
  onResetClick: () => void
  disabled?: boolean
}

export function Actions({
  onCompareHandsClick,
  onResetClick,
  disabled = false,
}: Props) {
  return (
    <footer className="flex justify-center gap-4">
      <button
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors cursor-pointer"
        disabled={disabled}
        onClick={onCompareHandsClick}
      >
        Compare Hands
      </button>
      <button
        className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-lg transition-colors cursor-pointer"
        disabled={disabled}
        onClick={onResetClick}
      >
        Reset
      </button>
    </footer>
  )
}
