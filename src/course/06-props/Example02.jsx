function Frame({ children }) {
  return <fieldset>{children}</fieldset>;
}
export default function Demo() {
  return <Frame>Selected plan</Frame>;
}
