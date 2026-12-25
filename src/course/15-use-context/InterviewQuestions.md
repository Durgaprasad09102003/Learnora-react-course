# Interview practice

### 1. How does createContext work?

Defines a channel with a static fallback when no provider exists.

### 2. How does Provider work?

Supplies a value to its descendant subtree.

### 3. How does useContext work?

Reads the nearest matching ancestor value during render.

### 4. How does Context update work?

Refreshes consumers when the supplied value changes.

### 5. How does Scoped state work?

Keeps a preference local to one branch instead of making all data global.

### 6. What would you check if the demo behaved unexpectedly?

Fresh object values can refresh every reader. Split unrelated channels. Compare against this outcome. Switch alternates teal and tomato.
