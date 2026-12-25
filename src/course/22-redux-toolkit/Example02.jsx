import { Provider, useSelector, useDispatch } from "react-redux";
import { createSlice, configureStore } from "@reduxjs/toolkit";
const cart = createSlice({
  name: "cart",
  initialState: 0,
  reducers: { add: (n) => n + 1 },
});
const store = configureStore({ reducer: cart.reducer });
function Count() {
  const dispatch = useDispatch();
  const n = useSelector((n) => n);
  return <button onClick={() => dispatch(cart.actions.add())}>Cart {n}</button>;
}
export default function Demo() {
  return (
    <Provider store={store}>
      <Count />
    </Provider>
  );
}
