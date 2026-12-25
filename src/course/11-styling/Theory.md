# Styling React

**Prerequisites** — Complete day 10 and run the development server.

## Objective

Design responsive panels. Think of a shared paint palette. External CSS helps you do this. Applies reusable selectors through an imported stylesheet.

## How it works

- **External CSS** — Applies reusable selectors through an imported stylesheet.
- **CSS Modules** — Expose locally scoped class names through a .module.css import.
- **Flexbox** — Aligns items along one main axis with optional wrapping.
- **Grid** — Organizes rows and columns with responsive tracks such as auto-fit.
- **CSS variable** — Shares a cascading value through var(--accent) that inline styles can override dynamically.

## Syntax and execution

```
grid-template-columns: repeat(auto-fit, minmax(140px, 1fr))
```

1. Start with a grid container. The minimum reserves a readable width and the fractional track shares remaining space.
2. Resize the preview. The browser fits as many tracks as possible and wraps the rest onto new rows.
3. For runtime choices, set a custom property in style and read it from CSS. Keep repeated layout rules in the stylesheet.

## Code walkthrough

### 1. Class

Use the shared accent selector. Highlight uses the course accent. Find the returned JSX and identify which values determine its output.

### 2. Flex row

Space siblings across one axis. Start and End move to opposite edges. Find the returned JSX and identify which values determine its output.

### 3. Responsive grid

Change the minimum track width using a slider. Larger widths reduce the number of columns when space is limited. Trace `useState` → `map`. Find the returned JSX and identify which values determine its output.

### 4. Scoped style

Use a module class for a local border. Only the local panel gains a dashed border. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Fixed widths overflow narrow screens. Use flexible tracks.

## Recap

Design responsive panels. Explain why Flexbox matters in this example and demonstrate the result without looking at the solution.
