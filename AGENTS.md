## Project Agents and Skills

This project defines a custom local framework called **mini-vue** under the `mini-vue/` directory, exposed via the `@mini-vue` alias in TypeScript and Vite.

### mini-vue Skill

- **Skill name**: `mini-vue`
- **Location**: `.cursor/skills/mini-vue/SKILL.md`
- **Purpose**: Guides the agent when working with the local mini-vue framework in this repo.

The agent should apply this skill when:

- The user mentions **mini-vue** or `@mini-vue`
- Code imports from `@mini-vue` (e.g. in `src/main.tsx`, `src/App.tsx`, or components)
- The user asks how to add or modify components, reactivity, or mounting logic using this custom framework

### How to Use mini-vue in This Project

- Entry point: `mini-vue/index.ts` exports `component`, `mount`, `reactive`, `ref`, `watchEffect`, and `h`.
- Components:
  - Define components with `component(setup)` and return a render function that uses JSX.
  - Follow the patterns used in `src/App.tsx` and `src/components/TodoList.tsx`.
- Mounting:
  - Use `mount(RootComponent, document.getElementById('app'))` in `src/main.tsx` (already set up).
- Reactivity:
  - Use `ref` for single primitive values and `reactive` for arrays/objects you mutate.

For detailed guidance, see the mini-vue skill file at `.cursor/skills/mini-vue/SKILL.md`.

