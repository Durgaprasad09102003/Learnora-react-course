# Interview practice

### 1. How does Catalog work?

Keeps source products separate from sorted and filtered views.

### 2. How does Cart slice work?

Tracks quantities by product ID across screens.

### 3. How does Wishlist work?

Stores unique saved IDs independently of purchases.

### 4. How does Mock checkout work?

Summarizes a simulated order without collecting real payment details.

### 5. How does Persistence work?

Restores non-sensitive cart data across refreshes.

### 6. What would you check if the demo behaved unexpectedly?

Sorting shared data in place changes other screens. Sort a filtered copy. Compare against this outcome. Checkout clears purchased items while the wishlist survives.
