import React, { memo } from 'react'
import { Trash2 } from 'lucide-react'

export default memo(function TodoItem({ todo, toggle, remove }) {
  if (import.meta.env.DEV) console.debug('Render TodoItem', todo.id)
  return (
    <li>
      <label>
        <input type="checkbox" checked={todo.done} onChange={() => toggle(todo.id)} />
        <span>{todo.text}</span>
      </label>
      <button aria-label={'Remover ' + todo.text} onClick={() => remove(todo.id)}>
        <Trash2 size={18} />
      </button>
    </li>
  )
})
