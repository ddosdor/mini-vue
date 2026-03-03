import { component, ref } from '@mini-vue'

type TodoInputProps = {
  onAdd: (title: string) => void
}

export default component((props: TodoInputProps) => {
  const value = ref('')

  const handleChange = (event: Event) => {
    const target = event.target as HTMLInputElement | null
    value.value = target?.value ?? ''
  }

  const submit = () => {
    if (!value.value.trim()) return
    props.onAdd(value.value)
    value.value = ''
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      submit()
    }
  }

  return () => (
    <div class="space-y-2">
      <label class="block text-xs font-semibold tracking-wide uppercase text-slate-400">
        Add a task
      </label>

      <div class="flex flex-col gap-2 sm:flex-row">
        <input
          class="flex-1 rounded-lg border border-slate-600 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none ring-0 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/60"
          placeholder="What do you want to get done?"
          value={value.value}
          onInput={handleChange}
          onKeydown={handleKeyDown}
        />

        <button
          type="button"
          class="inline-flex items-center justify-center rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-sky-900/40 transition hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:opacity-60 disabled:cursor-default"
          onClick={submit}
          disabled={!value.value.trim()}
        >
          Add
        </button>
      </div>
    </div>
  )
})
