import React, { useContext } from 'react'
import { TodoContext } from '../context/TodoContext'

export default function TodoFilters() {
  const { filter, setFilter } = useContext(TodoContext)
  return (
    <div className="filters" role="group" aria-label="Filtrar tarefas">
      {['Todas', 'Pendentes', 'Concluídas'].map(name => (
        <button key={name} aria-pressed={name === filter}
          onClick={() => setFilter(name)}>{name}</button>
      ))}
    </div>
  )
}
