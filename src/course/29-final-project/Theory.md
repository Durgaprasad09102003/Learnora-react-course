# Commerce capstone

**Prerequisites** — Complete day 28 and run the development server.

## Objective

Deliver a responsive storefront. Think of a shop with a catalog and checkout desk. Catalog helps you do this. Keeps source products separate from sorted and filtered views.

## How it works

- **Catalog** — Keeps source products separate from sorted and filtered views.
- **Cart slice** — Tracks quantities by product ID across screens.
- **Wishlist** — Stores unique saved IDs independently of purchases.
- **Mock checkout** — Summarizes a simulated order without collecting real payment details.
- **Persistence** — Restores non-sensitive cart data across refreshes.

## Syntax and execution

```
const lines = products.filter(item => cart[item.id])
```

1. Fetch the catalog once and derive the visible list. Redux stores quantities and saved IDs so the two collections can share one product record.
2. Use a selected product for detail view. Add a second unit, remove one and check the total before registering a demo alias.
3. The checkout action empties only the cart. Inspect src/store/shop.js and refresh to confirm the wishlist remains.

## Code walkthrough

### 1. Categories

Select a department. Choosing Books changes the caption. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 2. Order subtotal

Multiply line quantities before summing. Two $15 items and one $10 item total $40. Trace `reduce`. Find the returned JSX and identify which values determine its output.

### 3. Studio Store

Browse products, register a demo alias and place a simulated order. Checkout clears purchased items while the wishlist survives. Find the returned JSX and identify which values determine its output.

### 4. Stock cap

Disable a purchase at the limit. The button disables at three. Trace `useState`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Sorting shared data in place changes other screens. Sort a filtered copy.

## Recap

Deliver a responsive storefront. Explain why Wishlist matters in this example and demonstrate the result without looking at the solution.
