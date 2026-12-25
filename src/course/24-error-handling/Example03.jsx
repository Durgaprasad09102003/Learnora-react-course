// A parent boundary switches to fallback output after a child render throws. The failing subtree unmounts.
import { Component, useState } from "react";
class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <button onClick={() => this.setState({ failed: false })}>Retry</button>
    ) : (
      this.props.children
    );
  }
}
function Risk() {
  const [bad, set] = useState(false);
  if (bad) throw Error("Practice failure");
  return <button onClick={() => set(true)}>Trigger failure</button>;
}
export default function Demo() {
  return (
    <Boundary>
      <Risk />
    </Boundary>
  );
}
