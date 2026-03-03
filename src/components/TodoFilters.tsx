import { component } from '@mini-vue'

import type { Todo } from './TodoList'

export type TodoFilter = 'all' | 'active' | 'done'

type TodoFiltersProps = {
  value: TodoFilter
  onChange: (next: TodoFilter) => void
  todos: Todo[]
}

const FILTERS: { id: TodoFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'done', label: 'Done' },
]

export default component((props: TodoFiltersProps) => {
  const isActive = (id: TodoFilter) => props.value === id

  const getCounts = () => {
    const all = props.todos.length
    const done = props.todos.filter(todo => todo.done).length
    const active = all - done

    return { all, active, done }
  }

  return () => {
    const counts = getCounts()

    return (
      <nav class="inline-flex items-center gap-1 rounded-full bg-slate-900/60 p-1 text-xs">
        {FILTERS.map(filter => {
          const active = isActive(filter.id)
          const count =
            filter.id === 'all'
              ? counts.all
              : filter.id === 'active'
                ? counts.active
                : counts.done

          return (
            <button
              key={filter.id}
              type="button"
              class={`
                inline-flex items-center gap-1 rounded-full px-3 py-1 font-medium transition
                ${active
                  ? 'bg-sky-600 text-white shadow-sm shadow-sky-900/40'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-50'
                }
              `}
              onClick={() => props.onChange(filter.id)}
            >
              <span>{filter.label}</span>
              <span class="text-[10px] font-normal text-slate-300/80">
                {count}
              </span>
            </button>
          )
        })}
      </nav>
    )
  }
})

