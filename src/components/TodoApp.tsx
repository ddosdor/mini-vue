import { component, reactive, ref } from '@mini-vue'

import TodoInput from './TodoInput'
import TodoFilters, { type TodoFilter } from './TodoFilters'
import TodoList, { type Todo } from './TodoList'

export default component(() => {
  const todos = reactive<Todo[]>([])
  const filter = ref<TodoFilter>('all')

  const addTodo = (title: string) => {
    const trimmed = title.trim()
    if (!trimmed) return

    todos.push({
      id: Date.now(),
      title: trimmed,
      done: false,
    })
  }

  const toggleTodoDone = (id: number) => {
    const target = todos.find(todo => todo.id === id)
    if (!target) return
    target.done = !target.done
  }

  const clearTodos = () => {
    if (todos.length === 0) return
    todos.length = 0
  }

  const setFilter = (next: TodoFilter) => {
    filter.value = next
  }

  return () => {
    return (
      <section class="bg-slate-800/70 border border-slate-700 rounded-2xl shadow-xl shadow-slate-950/40 p-5 md:p-6 space-y-5">
        <TodoInput onAdd={addTodo} />

        <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <TodoFilters
            value={filter.value}
            onChange={setFilter}
            todos={todos}
          />

          <button
            type="button"
            class="mt-1 inline-flex items-center justify-center rounded-full border border-slate-600 px-3 py-1 text-xs font-medium text-slate-300 hover:bg-slate-700/70 hover:text-slate-100 disabled:opacity-40 disabled:cursor-default md:mt-0"
            onClick={clearTodos}
            disabled={todos.length === 0}
          >
            Clear list
          </button>
        </div>

        <TodoList
          todos={todos}
          filter={filter.value}
          onToggleDone={toggleTodoDone}
        />
      </section>
    )
  }
})
