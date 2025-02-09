import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Actions } from './Actions'

describe('Actions', () => {
  const onCompareHandsClick = vi.fn()
  const onResetClick = vi.fn()

  it('renders Compare Hands button only in evaluation phase', () => {
    const { rerender } = render(
      <Actions
        onCompareHandsClick={onCompareHandsClick}
        onResetClick={onResetClick}
        gamePhase="evaluation"
      />,
    )

    expect(screen.getByText('Compare Hands')).toBeInTheDocument()
    expect(screen.getByText('Reset')).toBeInTheDocument()

    rerender(
      <Actions
        onCompareHandsClick={onCompareHandsClick}
        onResetClick={onResetClick}
        gamePhase="card-selection"
      />,
    )

    expect(screen.queryByText('Compare Hands')).not.toBeInTheDocument()
    expect(screen.getByText('Reset')).toBeInTheDocument()
  })

  it('calls the correct handlers when buttons are clicked', () => {
    render(
      <Actions
        onCompareHandsClick={onCompareHandsClick}
        onResetClick={onResetClick}
        gamePhase="evaluation"
      />,
    )

    fireEvent.click(screen.getByText('Compare Hands'))
    expect(onCompareHandsClick).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByText('Reset'))
    expect(onResetClick).toHaveBeenCalledTimes(1)
  })
})
