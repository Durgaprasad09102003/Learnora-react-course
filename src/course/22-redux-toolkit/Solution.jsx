import { createSlice } from "@reduxjs/toolkit";
const list = createSlice({
  name: "list",
  initialState: [],
  reducers: {
    add(s, a) {
      s.push(a.payload);
    },
  },
});
export default function Demo() {
  return <b>{list.reducer([], list.actions.add("Book")).join()}</b>;
}
