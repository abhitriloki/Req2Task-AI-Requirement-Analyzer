import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the app title', () => {
    render(<App />)
    // Header displays "Req2Task" as the main title
    expect(screen.getByText('Req2Task')).toBeInTheDocument()
    // Subtitle is displayed separately
    expect(screen.getByText('AI Requirement Analyzer')).toBeInTheDocument()
  })
})
