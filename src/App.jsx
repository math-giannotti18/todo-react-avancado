import React, { useContext } from 'react'
import { CheckCheck, ListChecks } from 'lucide-react'
import { TodoContext, TodoProvider } from './context/TodoContext'
import TodoForm from './components/TodoForm'
import TodoFilters from './components/TodoFilters'
import TodoItem from './components/TodoItem'

function TodoList() {
  const { total, completed, visible, filter, toggle, remove, failed } = useContext(TodoContext)
  const percent = total ? Math.round(completed / total * 100) : 0
  return (
    <main>
      <header><CheckCheck /> Em dia</header>
      <h1>Minhas tarefas</h1>
      <div className="summary" aria-live="polite">
        <span>{completed} de {total} concluídas</span><strong>{percent}%</strong>
      </div>
      <div className="track"><div style={{ width: percent + '%' }} /></div>
      <TodoForm />
      {failed && <p role="alert">Não foi possível salvar neste navegador.</p>}
      <TodoFilters />
      {visible.length ? (
        <ul>
          {visible.map(todo => (
            <TodoItem key={todo.id} todo={todo} toggle={toggle} remove={remove} />
          ))}
        </ul>
      ) : (
        <section role="status">
          <ListChecks size={40} />
          <h2>{!total ? 'Sua lista está vazia' : filter === 'Pendentes'
            ? 'Tudo em dia!' : 'Nenhuma tarefa concluída'}</h2>
          {!total && <p>Adicione sua primeira tarefa acima.</p>}
        </section>
      )}
    </main>
  )
}

export default function App() {
  return <TodoProvider><TodoList /></TodoProvider>
}
