import { createSlice, configureStore } from "@reduxjs/toolkit";
const initialState = { cart: {}, saved: [], accounts: [], user: "" };
function restore() {
  try {
    const data = JSON.parse(localStorage.getItem("studio.v1"));
    if (data?.cart && Array.isArray(data.accounts) && Array.isArray(data.saved))
      return data;
  } catch {
    /* Storage may be disabled. */
  }
  return initialState;
}
const shop = createSlice({
  name: "studio",
  initialState: restore(),
  reducers: {
    change(state, { payload: { id, amount } }) {
      const next = (state.cart[id] || 0) + amount;
      if (next > 0) state.cart[id] = next;
      else delete state.cart[id];
    },
    favorite(state, { payload: id }) {
      state.saved = state.saved.includes(id)
        ? state.saved.filter((x) => x !== id)
        : [...state.saved, id];
    },
    register(state, { payload: name }) {
      state.accounts.push(name);
      state.user = name;
    },
    login(state, { payload: name }) {
      state.user = name;
    },
    checkout(state) {
      state.cart = {};
    },
  },
});
export const actions = shop.actions;
export const store = configureStore({ reducer: shop.reducer });
store.subscribe(() => {
  try {
    localStorage.setItem("studio.v1", JSON.stringify(store.getState()));
  } catch {
    /* The session still works in memory. */
  }
});
