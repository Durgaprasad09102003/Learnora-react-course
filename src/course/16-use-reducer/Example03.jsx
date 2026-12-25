// Dispatch queues work. The reducer receives the previous state and action and decides whether to accept the transition.
import { useReducer } from "react";
function reduce(s, a) {
  if (s.balance + a.amount < 0) return s;
  return { ...s, balance: s.balance + a.amount };
}
export default function Demo() {
  const [s, send] = useReducer(reduce, { balance: 0 });
  return (
    <>
      {s.balance}
      <button onClick={() => send({ amount: 5 })}>Deposit</button>
      <button onClick={() => send({ amount: -5 })}>Withdraw</button>
    </>
  );
}
