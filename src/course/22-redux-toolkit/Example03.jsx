// Wrap consumers in Provider. The button dispatches an action and useSelector reads the resulting count.
import axios from "axios";
import { Provider, useSelector, useDispatch } from "react-redux";
import {
  createSlice,
  configureStore,
  createAsyncThunk,
} from "@reduxjs/toolkit";
const load = createAsyncThunk(
  "stock/load",
  async () => (await axios.get("/catalog.json")).data.length,
);
const stock = createSlice({
  name: "stock",
  initialState: "Ready",
  reducers: {},
  extraReducers: (b) =>
    b
      .addCase(load.pending, () => "Loading")
      .addCase(load.fulfilled, (_, a) => a.payload + " products")
      .addCase(load.rejected, () => "Failed"),
});
const store = configureStore({ reducer: stock.reducer });
function Stock() {
  const dispatch = useDispatch();
  const status = useSelector((s) => s);
  return <button onClick={() => dispatch(load())}>{status}</button>;
}
export default function Demo() {
  return (
    <Provider store={store}>
      <Stock />
    </Provider>
  );
}
