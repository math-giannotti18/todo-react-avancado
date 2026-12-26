import React, { createContext, useCallback, useMemo, useState } from 'react'
import { readStorage, useLocalStorage } from '../hooks/useLocalStorage'

export const TodoContext = createContext(null)
const key = 'em-dia.todos.v1'

function loadTodos() {
  const data = readStorage(key, [])
  return Array.isArray(data) ? data.filter(item =>
    typeof item?.id === 'string' && typeof item.text === 'string' &&
    typeof item.done === 'boolean'
  ) : []
}

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState(loadTodos)
  const [filter, setFilter] = useState('Todas')
  const failed = useLocalStorage(key, todos)

  function add(text) {
    if (!text.trim()) return
    const todo = { id: crypto.randomUUID(), text: text.trim(), done: false }
    setTodos(items => [todo, ...items])
    if (filter === 'Concluídas') setFilter('Todas')
  }

  const toggle = useCallback(id => {
    setTodos(items => items.map(item =>
      item.id === id ? { ...item, done: !item.done } : item
    ))
  }, [])

  const remove = useCallback(id => {
    setTodos(items => items.filter(item => item.id !== id))
  }, [])

  const completed = useMemo(() => todos.filter(item => item.done).length, [todos])
  const visible = useMemo(() => filter === 'Todas' ? todos :
    todos.filter(item => item.done === (filter === 'Concluídas')), [todos, filter])

  return (
    <TodoContext.Provider value={{
      total: todos.length, completed, visible, filter, setFilter, add, toggle, remove, failed
    }}>
      {children}
    </TodoContext.Provider>
  )
}
