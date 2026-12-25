# Context API

**Prerequisites** — Complete day 14 and run the development server.

## Objective

Share a theme across descendants. Think of a room broadcasting one language. createContext helps you do this. Defines a channel with a static fallback when no provider exists.

## How it works

- **createContext** — Defines a channel with a static fallback when no provider exists.
- **Provider** — Supplies a value to its descendant subtree.
- **useContext** — Reads the nearest matching ancestor value during render.
- **Context update** — Refreshes consumers when the supplied value changes.
- **Scoped state** — Keeps a preference local to one branch instead of making all data global.

## Syntax and execution

```
const Theme = createContext('light')
```

1. Declare the context once outside components. Use the same object for the provider and every consumer.
2. Place a provider above the part of the tree that needs the preference. Its owner can store the value in state.
3. Toggle the owner and inspect the descendant. A sibling outside the provider still reads the default.

## Code walkthrough

### 1. Fallback

Read context without a provider. The unprovided context returns light. Trace `createContext` → `useContext`. Find the returned JSX and identify which values determine its output.

### 2. Override

Provide a closer value to a child. The provider overrides light with dark. Trace `createContext` → `useContext`. Find the returned JSX and identify which values determine its output.

### 3. Theme

Pass a changing color through context. Switch alternates teal and tomato. Trace `createContext` → `useContext` → `useState`. Find the returned JSX and identify which values determine its output.

### 4. Language

Read different values from sibling providers. EN and FR render side by side. Trace `createContext` → `useContext`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Fresh object values can refresh every reader. Split unrelated channels.

## Recap

Share a theme across descendants. Explain why useContext matters in this example and demonstrate the result without looking at the solution.
