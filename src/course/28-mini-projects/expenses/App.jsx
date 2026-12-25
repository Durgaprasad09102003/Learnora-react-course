import "./styles.css";
import { useLocalStorage } from "../../../hooks";
function Controls() {
  const [rows, set] = useLocalStorage("project.expenses", []);
  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const f = e.target;
          if (!f.elements.namedItem("item").value.trim()) return;
          set([
            ...rows,
            {
              id: crypto.randomUUID(),
              label: f.elements.namedItem("item").value,
              cents: Math.round(+f.elements.namedItem("cost").value * 100),
            },
          ]);
          f.reset();
        }}
      >
        <input required aria-label="Item" placeholder="Item" name="item" />
        <input
          required
          type="number"
          aria-label="Cost"
          placeholder="Cost"
          name="cost"
          min=".01"
          step=".01"
        />
        <button>Add</button>
      </form>
      {rows.map((r) => (
        <p key={r.id}>
          {r.label} ${(r.cents / 100).toFixed(2)}{" "}
          <button onClick={() => set(rows.filter((x) => x.id !== r.id))}>
            Remove
          </button>
        </p>
      ))}
      <b>
        Total ${(rows.reduce((sum, r) => sum + r.cents, 0) / 100).toFixed(2)}
      </b>
    </>
  );
}
export default function App() {
  return (
    <section className="mini-expenses">
      <Controls />
    </section>
  );
}
