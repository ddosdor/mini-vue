import { component } from '@mini-vue'

import type { Todo } from './TodoList'

type TodoItemProps = {
  todo: Todo
  onToggleDone: (id: number) => void
}

export default component((props: TodoItemProps) => {
  const handleChange = () => {
    props.onToggleDone(props.todo.id)
  }

  return () => (
    <li class="flex items-center gap-3 py-2">
      <label class="flex items-center gap-3 flex-1 cursor-pointer">
        <input
          type="checkbox"
          class="h-4 w-4 rounded border-slate-600 bg-slate-900 text-sky-500 focus:ring-sky-500"
          checked={props.todo.done}
          onChange={handleChange}
        />
        <span
          class={`
            text-sm
            ${props.todo.done ? 'text-slate-500 line-through' : 'text-slate-100'}
          `}
        >
          {props.todo.title}
        </span>
      </label>
    </li>
  )
})
