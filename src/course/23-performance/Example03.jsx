// Preview the change while the action is pending. The committed count takes over when it resolves.
import { useActionState, useOptimistic } from "react";

export default function Demo() {
  const [votes, submit, pending] = useActionState(async (n) => {
    preview(1);
    await new Promise((resolve) => setTimeout(resolve, 800));
    return n + 1;
  }, 0);
  const [visible, preview] = useOptimistic(votes, (n, x) => n + x);
  return (
    <form action={submit}>
      <button disabled={pending}>
        Vote {visible} {pending && "Saving"}
      </button>
    </form>
  );
}
