import React, { useContext, useState } from 'react'
import { Plus } from 'lucide-react'
import { TodoContext } from '../context/TodoContext'

export default function TodoForm() {
  const { add } = useContext(TodoContext)
  const [text, setText] = useState('')

  function submit(event) {
    event.preventDefault()
    add(text)
    setText('')
    event.currentTarget.elements.task.focus()
  }

  return (
    <form onSubmit={submit}>
      <input aria-label="Nova tarefa" name="task" value={text} maxLength={200}
        onChange={event => setText(event.target.value)} placeholder="O que precisa fazer?" />
      <button disabled={!text.trim()} aria-label="Adicionar">
        <Plus size={22} /><span>Adicionar</span>
      </button>
    </form>
  )
}
