// Check the status before awaiting JSON. Network errors and malformed JSON can both reach catch.
import { useState, useEffect } from "react";

export default function Demo() {
  const [msg, set] = useState("Loading");
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    let live = true;
    async function load() {
      try {
        const res = await fetch(
          import.meta.env.VITE_POST_URL ||
            "https://jsonplaceholder.typicode.com/posts/1",
          { signal: controller.signal },
        );
        if (!res.ok) throw Error();
        const post = await res.json();
        if (live) set(post.title || "Empty");
      } catch {
        if (live) set("Offline sample • Learn React");
      }
    }
    load();
    return () => {
      live = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, []);
  return <p>{msg}</p>;
}
