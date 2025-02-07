export function Results() {
  return (
    <div className="mb-8 text-center">
      <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-amber-500/10 rounded-lg p-8 inline-block min-w-[300px]">
        <h2 className="text-2xl font-bold text-amber-500 mb-2">
          Hand 1 Wins! 🏆
        </h2>
        <p className="text-gray-400">
          with a{' '}
          <span className="text-amber-500 font-semibold">Royal Flush</span>
        </p>
      </div>
    </div>
  )
}
