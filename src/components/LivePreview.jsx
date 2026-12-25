import { Suspense, useState } from "react";
import { RotateCcw } from "lucide-react";
import { views, sources } from "../services/files";
import CodeBlock from "./CodeBlock";
const explain = {
  useState: "Keep a snapshot and request a render through its setter.",
  useEffect:
    "Synchronize after commit and return cleanup for work that outlives a render.",
  useRef: "Retain a mutable cell without scheduling a render.",
  useContext: "Read the nearest provider.",
  map: "Return one result per input.",
  filter: "Keep only records satisfying the predicate.",
  reduce: "Accumulate the values into a single result.",
  useFetch: "Cancel the request when the component leaves.",
  useReducer: "Dispatch events to compute the next state.",
  useMemo: "Reuse the computed value until dependencies change.",
  useSelector: "Subscribe to the selected store value.",
  useDispatch: "Send an action to the store.",
  useForm: "Register fields and collect validation errors.",
  useLocalStorage: "Read once and persist subsequent edits.",
  useDebounce: "Delay output until edits stop.",
  useWindowSize: "Track viewport dimensions with a resize listener.",
  useActionState: "Keep the result of the last action.",
  useOptimistic: "Render a temporary result while saving.",
  useParams: "Read matched URL segments.",
  useSearchParams: "Read and replace the URL query.",
  useNavigate: "Change the current route from a handler.",
};
export default function LivePreview({ lesson, demo, level }) {
  const [key, reset] = useState(0);
  const root = "../course/" + lesson.folder + "/",
    path = root + demo.file,
    View = views[path];
  const paths = [path];
  if (lesson.day === 27) paths.push(root + "Typed.tsx");
  if (lesson.day === 26) paths.push(root + "examples.test.jsx");
  if (lesson.day === 29 && demo.name === "Studio Store")
    paths.push(root + "Shop.jsx", "../store/shop.js");
  const project = sources[path].match(/\.\/([a-z]+)\/App.jsx/);
  if (project) paths.push(root + project[1] + "/App.jsx");
  if (paths.some((p) => sources[p].includes("hooks")))
    paths.push("../hooks/index.js");
  return (
    <section className="card preview">
      <small className="accent">{level}</small>
      <h3>{demo.name}</h3>
      <p>{demo.action}.</p>
      <small>src/{path.slice(3)}</small>
      <div className="output">
        <div className="between">
          <small>LIVE OUTPUT</small>
          <button onClick={() => reset(key + 1)}>
            <RotateCcw /> Restart
          </button>
        </div>
        <Suspense fallback="Loading…">
          <View key={key} />
        </Suspense>
      </div>
      {paths.map((p) => (
        <details key={p}>
          <summary>Source · src/{p.slice(3)}</summary>
          <CodeBlock
            source={sources[p]}
            language={p.endsWith("tsx") ? "tsx" : "jsx"}
          />
        </details>
      ))}
      <details>
        <summary>Walkthrough & practice</summary>
        <p>{demo.desc || lesson.goal + "."}</p>
        {demo.steps?.map((s) => (
          <p key={s}>
            <code>{s}</code>{" "}
            {explain[s] ||
              lesson.terms.find((t) => t[0] === s)?.[1] ||
              "Trace the arguments and inspect the returned value in the debugger."}
          </p>
        ))}
        <p>
          <b>Expected result</b> — {demo.result || demo.action}.
        </p>
        <p>
          <b>Watch for</b> — {lesson.mistake}
        </p>
        <p>
          <b>Practice</b> —{" "}
          {demo.key
            ? "Add a reset control and verify the first render."
            : lesson.task + "."}
        </p>
      </details>
    </section>
  );
}
