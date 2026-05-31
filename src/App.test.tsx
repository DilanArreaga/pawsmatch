import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

describe('PawsMatch App', () => {
  it('renders the app title', () => {
    render(<App />)
    expect(screen.getByText(/PawsMatch/i)).toBeInTheDocument()
  })

  it('renders a pet card', () => {
    render(<App />)
    expect(screen.getByText(/Luna|Milo|Zeus|Nala|Rocky|Cleo/i)).toBeInTheDocument()
  })

  it('renders filter buttons', () => {
    render(<App />)
    expect(screen.getByText(/Todos/i)).toBeInTheDocument()
    expect(screen.getByText(/Perros/i)).toBeInTheDocument()
    expect(screen.getByText(/Gatos/i)).toBeInTheDocument()
  })

  it('renders adopt and pass buttons', () => {
    render(<App />)
    expect(screen.getByText(/Adoptar/i)).toBeInTheDocument()
    expect(screen.getByText(/Pasar/i)).toBeInTheDocument()
  })

  it('clicking pass moves to next pet', () => {
    render(<App />)
    const passButton = screen.getByText(/Pasar/i)
    fireEvent.click(passButton)
    expect(screen.getByText(/Pasados/i)).toBeInTheDocument()
  })
})