describe('App', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should allow selecting cards for both hands and compare them', () => {
    // Verify initial state
    cy.findByRole('heading', { name: 'Poker Hands Evaluator' }).should('exist')
    cy.findByText('Compare two poker hands to find the winner').should('exist')
    cy.findByTestId('results').should('not.exist')

    // Select cards for Hand 1
    cy.findByTestId('hand-0').within(() => {
      cy.findByRole('button', { name: 'Add Cards' }).click()
    })
    cy.findByText('Select cards for Hand 1').should('exist')
    cy.findByTestId('deck-dialog-cards').within(() => {
      // Select a Straight Flush in Hearts
      cy.findByTestId('card-A-H').click()
      cy.findByTestId('card-K-H').click()
      cy.findByTestId('card-Q-H').click()
      cy.findByTestId('card-J-H').click()
      cy.findByTestId('card-10-H').click()
    })
    cy.findByTestId('deck-dialog-cards').should('not.exist')

    // Select cards for Hand 2
    cy.findByTestId('hand-1').within(() => {
      cy.findByRole('button', { name: 'Add Cards' }).click()
    })
    cy.findByText('Select cards for Hand 2').should('exist')
    cy.findByTestId('deck-dialog-cards').within(() => {
      // Select a Full House
      cy.findByTestId('card-7-H').click()
      cy.findByTestId('card-7-D').click()
      cy.findByTestId('card-7-S').click()
      cy.findByTestId('card-K-C').click()
      cy.findByTestId('card-K-D').click()
    })
    cy.findByTestId('deck-dialog-cards').should('not.exist')

    // Compare hands
    cy.findByRole('button', { name: 'Compare Hands' }).click()

    // Verify results
    cy.findByTestId('results').within(() => {
      cy.findByText('Hand 1 Wins!').should('exist')
      cy.findByTestId('trophy-icon').should('be.visible')
      cy.findByText('Straight Flush').should('exist')
    })

    // Reset game
    cy.findByRole('button', { name: 'Reset' }).click()

    // Verify game was reset
    cy.findAllByRole('button', { name: 'Add Cards' }).should('have.length', 2)
    cy.findByTestId('results').should('not.exist')
  })

  it('should allow removing cards from hands', () => {
    // Add cards to Hand 1
    cy.findByTestId('hand-0').within(() => {
      cy.findByRole('button', { name: 'Add Cards' }).click()
    })
    cy.findByTestId('deck-dialog-cards').within(() => {
      cy.findByTestId('card-A-H').click()
      cy.findByTestId('card-K-H').click()
    })
    cy.findByRole('button', { name: 'Close' }).click()
    cy.findByTestId('deck-dialog-cards').should('not.exist')

    // Remove a card
    cy.findByTestId('hand-0').within(() => {
      cy.findByTestId('card-A-H').click()

      // Verify card was removed
      cy.findByTestId('card-A-H').should('not.exist')
      cy.findByTestId('card-K-H').should('exist')
    })
  })

  it('should show a tie when both hands have the same rank', () => {
    // Select Royal Flush in Hearts for Hand 1
    cy.findByTestId('hand-0').within(() => {
      cy.findByRole('button', { name: 'Add Cards' }).click()
    })
    cy.findByTestId('deck-dialog-cards').within(() => {
      cy.findByTestId('card-A-H').click()
      cy.findByTestId('card-K-H').click()
      cy.findByTestId('card-Q-H').click()
      cy.findByTestId('card-J-H').click()
      cy.findByTestId('card-10-H').click()
    })
    cy.findByTestId('deck-dialog-cards').should('not.exist')

    // Select Royal Flush in Diamonds for Hand 2
    cy.findByTestId('hand-1').within(() => {
      cy.findByRole('button', { name: 'Add Cards' }).click()
    })
    cy.findByTestId('deck-dialog-cards').within(() => {
      cy.findByTestId('card-A-D').click()
      cy.findByTestId('card-K-D').click()
      cy.findByTestId('card-Q-D').click()
      cy.findByTestId('card-J-D').click()
      cy.findByTestId('card-10-D').click()
    })
    cy.findByTestId('deck-dialog-cards').should('not.exist')

    // Compare hands
    cy.findByRole('button', { name: 'Compare Hands' }).click()

    // Verify tie result
    cy.findByTestId('results').within(() => {
      cy.findByText("It's a tie!").should('exist')
      cy.findByTestId('trophy-icon').should('not.exist')
    })
  })
})
