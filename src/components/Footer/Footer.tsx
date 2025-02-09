export function Footer() {
  return (
    <footer className="mt-12 mb-8 text-center text-sm text-gray-400 border-t border-teal-800 pt-4">
      <p>
        Created by{' '}
        <a
          href="https://www.matoso.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-400 underline hover:no-underline"
        >
          Douglas Matoso
        </a>{' '}
        - Source code on{' '}
        <a
          href="https://github.com/doug2k1/poker-hands-evaluator"
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-400 underline hover:no-underline"
        >
          GitHub
        </a>
      </p>
    </footer>
  )
}
