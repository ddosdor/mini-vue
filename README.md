# Mini Vue Todo (Learning Project)

This repository is a small Todo app built with a custom local framework called `mini-vue`.

This framework and app were created only as a fun learning project, with help from AI and the Vue Mastery course.  
It should not be used to build real production applications.

## What This Project Is

- A Vite + TypeScript app using JSX.
- A custom framework under `mini-vue/`, imported via `@mini-vue`.
- A playground to understand core frontend concepts.
- Virtual DOM node creation.
- Mounting and rendering.
- Patching and diffing.
- Basic reactivity (`reactive`, `ref`, `watchEffect`).
- Component instance reuse and keyed children.

## mini-vue APIs (from `mini-vue/index.ts`)

- `component(setup)` to define components.
- `mount(source, container)` to mount a root component/VNode.
- `h(...)` as the VNode creation primitive used by JSX runtime.
- `reactive(objectOrArray)` for proxy-based reactive state.
- `ref(value)` for primitive reactive values.
- `watchEffect(effect)` for dependency tracking and reruns.
- `patch(oldVNode, newVNode)` for DOM updates.

## Usage Examples

### 1) Mount a root component

```tsx
// src/main.tsx
import { mount } from '@mini-vue'
import App from './App'

mount(App, document.getElementById('app'))
```

### 2) Create a component with local state (`ref`)

```tsx
import { component, ref } from '@mini-vue'

export default component(() => {
  const count = ref(0)

  return () => (
    <button type="button" onClick={() => { count.value += 1 }}>
      Count: {count.value}
    </button>
  )
})
```

### 3) Create a component with typed props

```tsx
import { component } from '@mini-vue'

type BadgeProps = {
  label: string
}

export default component((props: BadgeProps) => {
  return () => (
    <span>{props.label}</span>
  )
})
```

### 4) Use `reactive` for arrays/objects

```tsx
import { component, reactive } from '@mini-vue'

type Item = { id: number; title: string }

export default component(() => {
  const items = reactive<Item[]>([])

  const addItem = (title: string) => {
    items.push({ id: Date.now(), title })
  }

  return () => (
    <div>
      <button type="button" onClick={() => addItem('New item')}>
        Add
      </button>

      <ul>
        {items.map(item => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  )
})
```

### 5) Use `watchEffect` for side effects

```tsx
import { ref, watchEffect } from '@mini-vue'

const title = ref('Mini Vue')

watchEffect(() => {
  document.title = title.value
})
```

### 6) Compose components

```tsx
import { component } from '@mini-vue'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

export default component(() => {
  return () => (
    <section>
      <TodoInput onAdd={(value: string) => console.log(value)} />
      <TodoList todos={[]} filter="all" onToggleDone={() => {}} />
    </section>
  )
})
```

## How It Works (High Level)

- JSX is compiled using `jsxImportSource: "@mini-vue"` to `mini-vue/jsx-runtime.ts`.
- Components are functions created by `component(...)`; they return VNodes (usually via render functions).
- Root rendering uses `watchEffect`, so reactive reads trigger rerender.
- Renders produce new VNode trees, then `patch(...)` updates the existing DOM.
- Children diffing supports both simple index-based updates and keyed updates.

## Why This Is Not Production Ready

- `watchEffect` is intentionally minimal (no scheduler, no cleanup handling, no batching).
- Reactivity is basic and intentionally limited compared to Vue/React ecosystems.
- Runtime edge cases are not comprehensively covered (SSR, hydration, advanced lifecycle, devtools, etc.).
- No production-grade testing/perf/error-handling guarantees.
- This code is educational first, not hardened framework infrastructure.

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Build for production (for demo purposes only):

```bash
npm run build
```

4. Preview the build:

```bash
npm run preview
```

## Project Structure

- `mini-vue/` local framework implementation.
- `src/` Todo app built on top of `mini-vue`.
- `src/components/` app UI pieces (`TodoApp`, `TodoList`, `TodoInput`, etc.).
- `src/main.tsx` app entrypoint (`mount(App, el)`).

## Learning Credits

- Inspired by the Vue Mastery learning path.
- Implemented and iterated with AI assistance.
