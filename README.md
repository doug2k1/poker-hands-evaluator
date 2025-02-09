# Poker Hands Evaluator

Web application that allows users to compare two poker hands and determine the winner based on standard poker hand rankings. Built with React, TypeScript, and Tailwind CSS.

Live demo: [https://poker-hands-evaluator.netlify.app](https://poker-hands-evaluator.netlify.app)

![Screenshot of Poker Hands Evaluator](https://poker-hands-evaluator.netlify.app/screenshot.png)

## Features

- Interactive card selection interface
- Responsive design that works on both desktop and mobile devices
- Visualization of winning hands and rankings
- Comprehensive test coverage with both unit and E2E tests
- Perfect Lighthouse scores on Performance, Accessibility, and Best Practices audits

![Lighthouse scores](https://poker-hands-evaluator.netlify.app/lighthouse.png)

## Getting Started

### Prerequisites

- Node.js (v23 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/doug2k1/poker-hands-evaluator
cd poker-hands-evaluator
```

2. Install dependencies:

```bash
npm install
```

### Running the App

- Development mode:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

- Production build:

```bash
npm run build
npm run preview
```

### Testing

- Run unit tests:

```bash
npm test
```

- Run E2E tests with Cypress:

```bash
# Open Cypress Test Runner
npm run test:e2e:open

# Run tests headlessly
npm run test:e2e:run
```

## Design Decisions

### Technology Stack

- **React + TypeScript**: Provides type safety and better developer experience
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Vitest + Testing Library**: Comprehensive testing setup
- **Cypress**: End-to-end testing

### Architecture

- **State Management**: Uses React's built-in useReducer for game state management
- **Component Structure**: Modular components with clear separation of concerns
- **Services Layer**: Separate business logic (hand evaluation) from UI components
- **Type Safety**: Comprehensive TypeScript types for game state and actions

## Development Challenges

1. **Hand Evaluation Logic**: Implementing correct poker hand ranking rules while handling edge cases like ties and multiple hands of the same rank.

2. **State Management**: Designing a clean state management solution that handles all game phases (card selection, evaluation, results) without unnecessary complexity.

3. **Testing Strategy**: Setting up comprehensive testing covering both unit tests for game logic and E2E tests for user interactions.

4. **Card Selection UX**: Creating an intuitive interface for card selection while preventing invalid states (duplicate cards, incorrect hand sizes).

## Deployment

The app is deployed to Netlify automatically when a PR is merged into the main branch.

## Future Improvements

- Deal random cards
- Display current hand cards (miniatures) on the card selection modal
- Improve styles (shadows, gradients, etc.)
- Better animations (Motion library)
- Code-split the deck dialog component to reduce the initial bundle size
- Add CI pipeline with tests and linting
