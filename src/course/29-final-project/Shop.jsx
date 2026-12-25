import { useState } from "react";
import { Provider, useSelector, useDispatch } from "react-redux";
import { store, actions } from "../../store/shop";
import { useFetch } from "../../hooks";
import { Notebook, ShoppingBag, Coffee, Heart } from "lucide-react";
function Product({ item, open }) {
  const dispatch = useDispatch();
  const saved = useSelector((s) => s.saved.includes(item.id));
  const Icon = { Paper: Notebook, Kitchen: Coffee, Bags: ShoppingBag }[
    item.category
  ];
  return (
    <section className="card">
      <Icon size={44} />
      <h3>{item.name}</h3>
      <p>
        {open ? item.category : item.description} · ${item.price}
      </p>
      {open && <button onClick={open}>Details</button>}
      <button
        onClick={() => dispatch(actions.change({ id: item.id, amount: 1 }))}
      >
        Add to cart
      </button>
      <button
        aria-label={"Save " + item.name}
        aria-pressed={saved}
        onClick={() => dispatch(actions.favorite(item.id))}
      >
        <Heart fill={saved ? "currentColor" : "none"} />
      </button>
    </section>
  );
}
function Storefront() {
  const [page, go] = useState("Home");
  const [query, search] = useState("");
  const [category, filter] = useState("All");
  const [sort, order] = useState("Name");
  const [error, warn] = useState("");
  const [attempt, retry] = useState(0);
  const { data, error: failure } = useFetch("/catalog.json", attempt);
  const dispatch = useDispatch();
  const cart = useSelector((s) => s.cart),
    user = useSelector((s) => s.user),
    accounts = useSelector((s) => s.accounts),
    saved = useSelector((s) => s.saved);
  if (failure || (data && !Array.isArray(data)))
    return (
      <button onClick={() => retry(attempt + 1)}>
        Catalog unavailable • Retry
      </button>
    );
  if (!data) return <p role="status">Loading store…</p>;
  const lines = data.filter((x) => cart[x.id]);
  const total = lines.reduce((sum, x) => sum + x.price * cart[x.id], 0);
  const results = data
    .filter((x) =>
      page === "Wishlist"
        ? saved.includes(x.id)
        : (category === "All" || category === x.category) &&
          x.name.toLowerCase().includes(query.trim().toLowerCase()),
    )
    .sort((a, b) =>
      sort === "Name"
        ? a.name.localeCompare(b.name)
        : sort === "Lowest"
          ? a.price - b.price
          : b.price - a.price,
    );
  function account(e) {
    e.preventDefault();
    const alias = e.target.elements
      .namedItem("alias")
      .value.trim()
      .toLowerCase();
    const creating = e.nativeEvent.submitter?.value === "register";
    if (!alias || accounts.includes(alias) === creating)
      return warn(
        creating ? "Choose a new alias" : "Register this alias first",
      );
    dispatch(creating ? actions.register(alias) : actions.login(alias));
    warn("");
    go(lines.length ? "Cart" : "Home");
  }
  return (
    <div className="shop">
      <h2>Studio Supply</h2>
      <small>Demo accounts only • no passwords, real payments or orders</small>
      <p>
        {["Home", "Products", "Wishlist", "Cart", "Account"].map((x) => (
          <button key={x} aria-pressed={x === page} onClick={() => go(x)}>
            {x}
            {x === "Cart"
              ? " (" + Object.values(cart).reduce((a, b) => a + b, 0) + ")"
              : ""}
          </button>
        ))}
      </p>
      {page === "Home" && (
        <section className="card">
          <h2>Tools for your desk</h2>
          <p>Browse notebooks, mugs and carryalls.</p>
          <button onClick={() => go("Products")}>Shop collection</button>
        </section>
      )}
      {page === "Products" && (
        <>
          <input
            placeholder="Search products"
            aria-label="Search products"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          <select
            aria-label="Category"
            value={category}
            onChange={(e) => filter(e.target.value)}
          >
            {["All", ...new Set(data.map((x) => x.category))].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <select
            aria-label="Sort"
            value={sort}
            onChange={(e) => order(e.target.value)}
          >
            <option>Name</option>
            <option>Lowest</option>
            <option>Highest</option>
          </select>
        </>
      )}
      {["Products", "Wishlist"].includes(page) && (
        <div className="grid">
          {results.length
            ? results.map((item) => (
                <Product key={item.id} item={item} open={() => go(item)} />
              ))
            : "No matching products"}
        </div>
      )}
      {typeof page === "object" && <Product item={page} />}
      {page === "Account" &&
        (user ? (
          <button onClick={() => dispatch(actions.login(""))}>
            Logout {user}
          </button>
        ) : (
          <form onSubmit={account}>
            <input
              aria-label="Demo alias"
              name="alias"
              placeholder="Demo alias"
              required
            />
            <button value="login">Login</button>
            <button value="register">Register</button>
            {error}
          </form>
        ))}
      {["Cart", "Checkout"].includes(page) && (
        <>
          <h3>{page}</h3>
          {!lines.length && "Your cart is empty"}
          {lines.map((x) => (
            <p key={x.id}>
              {x.name} × {cart[x.id]} = ${x.price * cart[x.id]}{" "}
              {page === "Cart" &&
                [-1, 1].map((amount) => (
                  <button
                    key={amount}
                    onClick={() =>
                      dispatch(actions.change({ id: x.id, amount }))
                    }
                  >
                    {amount > 0 ? "+" : "−"}
                  </button>
                ))}
            </p>
          ))}
          <strong>Total ${total}</strong>
          {total > 0 &&
            (page === "Cart" ? (
              <button onClick={() => go(user ? "Checkout" : "Account")}>
                {user ? "Checkout" : "Sign in for checkout"}
              </button>
            ) : (
              <button
                onClick={() => {
                  dispatch(actions.checkout());
                  go("Receipt");
                }}
              >
                Place demo order
              </button>
            ))}
        </>
      )}
      {page === "Receipt" && (
        <p role="status">Demo order confirmed. No charge was made.</p>
      )}
    </div>
  );
}
export default function Shop() {
  return (
    <Provider store={store}>
      <Storefront />
    </Provider>
  );
}
