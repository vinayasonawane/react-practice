# State

In React, state is a component's built-in memory.

# Component mount Unmount

Component mounts means: a component appears on the screen for the first time.

Imagine a React component is like a person entering a room. 🚪

- Mount = enters the room (appears on screen).
- Update = changes something while in the room (re-renders).
- Unmount = leaves the room (is removed from the screen).

# React Hooks

In React, a Hook is a special JavaScript function that lets you "hook into" React state and lifecycle features from inside functional components.
Hooks let function components use React features such as state, context, and effects.

## Rules of Hooks

- Call Hooks at the top level of a function component or custom Hook—not inside conditions, loops, or nested functions.
- Call Hooks only from React function components or custom Hooks.
- Name custom Hooks with a `use` prefix, such as `useWindowSize`.

## Common Hooks

- `useState(initialValue)`: stores component state. Use a functional update when the next value depends on the previous one: `setCount(count => count + 1)`.
- `useEffect(setup, dependencies)`: synchronizes with external systems after rendering. Return a cleanup function when needed and include all reactive values used by the effect in its dependency list.
- `useContext(Context)`: reads the closest matching context provider's value.
- `useRef(initialValue)`: keeps a mutable value or DOM reference across renders; changing `.current` does not trigger a render.
- `useReducer(reducer, initialState)`: manages state through reducer actions, useful for more complex transitions.
- `useMemo(calculate, dependencies)` and `useCallback(fn, dependencies)`: cache a value or function when useful for performance; they are optimizations, not guarantees.

## Effect Dependencies

- Omitted dependency array: runs after every render.
- `[]`: runs after mount; cleanup runs on unmount. Development Strict Mode may repeat setup and cleanup to help reveal bugs.
- `[a, b]`: runs again when either dependency changes.

Prefer calculating values during render instead of keeping redundant state or using an effect for derived data.

# components

- In React, component names must start with a capital letter.

# Vite vs. Create React App

Vite is a tool that runs your React app during development.
Vite is a modern frontend build tool that provides a fast development server, hot module replacement, and optimized production builds.

# loading and error initial state

loading → true or false because it's a condition.

error → null or an error message because it stores information about the error.

# component's primary role is to describe UI. A custom hook's role is to share logic.

==============
