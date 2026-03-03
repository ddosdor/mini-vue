import { component } from '@mini-vue'

import TodoApp from './components/TodoApp'

export default component(() => {
  return () => (
    <div class="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center px-4">
      <div class="w-full max-w-xl">
        <header class="mb-6 text-center">
          <h1 class="text-3xl font-semibold tracking-tight mb-1">
            Mini Vue Todo
          </h1>
          <p class="text-sm text-slate-400">
            Capture tasks, mark them done, and keep your day organized.
          </p>
        </header>

        <main>
          <TodoApp />
        </main>

        <footer class="mt-6 text-center text-xs text-slate-500">
          Built with the local <span class="font-mono">@mini-vue</span> framework.
        </footer>
      </div>
    </div>
  )
})
