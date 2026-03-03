import { component } from '@mini-vue'

import TodoItem from './TodoItem'
import type { TodoFilter } from './TodoFilters'

export type Todo = {
  id: number
  title: string
  done: boolean
}

type TodoListProps = {
  todos: Todo[]
  filter: TodoFilter
  onToggleDone: (id: number) => void
}

export default component((props: TodoListProps) => {
  const visibleTodos = () => {
    if (props.filter === 'active') {
      return props.todos.filter(todo => !todo.done)
    }

    if (props.filter === 'done') {
      return props.todos.filter(todo => todo.done)
    }

    return props.todos
  }

  return () => {
    const todosToShow = visibleTodos()
    const hasTodos = todosToShow.length > 0

    return (
      <div class="mt-2 space-y-2 rounded-xl border border-slate-700 bg-slate-900/40 px-3 py-3">
        {hasTodos
          ? (
            <ul class="divide-y divide-slate-800/80">
              {todosToShow.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggleDone={props.onToggleDone}
                />
              ))}
            </ul>
          )
          : (
            <p class="py-3 text-center text-xs text-slate-500">
              You don&apos;t have any tasks yet. Add your first todo to get started.
            </p>
          )}
      </div>
    )
  }
})

