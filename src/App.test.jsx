// @vitest-environment jsdom
import React from 'react'
import { expect, test, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

test('gerencia tarefas, evita renderizar o item intacto e restaura a lista', () => {
  const log = vi.spyOn(console, 'debug')
  const app = render(<App />)
  const button = name => screen.getByRole('button', { name })
  const input = screen.getByRole('textbox')
  for (const value of ['   ', 'Estudar', 'Praticar']) {
    fireEvent.change(input, { target: { value } })
    fireEvent.click(button('Adicionar'))
  }
  expect(screen.getAllByRole('checkbox')).toHaveLength(2)
  log.mockClear()
  fireEvent.click(screen.getByLabelText('Estudar'))
  expect(log).toHaveBeenCalledTimes(1)
  log.mockRestore()
  fireEvent.click(button('Pendentes'))
  expect(screen.queryByText('Estudar')).toBeNull()
  fireEvent.click(button('Concluídas'))
  expect(screen.queryByText('Praticar')).toBeNull()
  expect(screen.getByLabelText('Estudar').checked).toBe(true)
  fireEvent.click(button('Todas'))
  fireEvent.click(button('Remover Praticar'))
  app.unmount()
  render(<App />)
  expect(screen.getAllByRole('checkbox')).toHaveLength(1)
  expect(screen.getByLabelText('Estudar').checked).toBe(true)
  fireEvent.click(screen.getByLabelText('Estudar'))
  expect(screen.getByLabelText('Estudar').checked).toBe(false)
})
