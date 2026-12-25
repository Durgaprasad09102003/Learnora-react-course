import { createSlice } from "@reduxjs/toolkit";
const slice = createSlice({
  name: "hits",
  initialState: 0,
  reducers: { hit: (n) => n + 1 },
});
export default function Demo() {
  return <p>First hit {slice.reducer(0, slice.actions.hit())}</p>;
}
