import { useState } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-tsx";
import "prismjs/components/prism-bash";
import { Copy } from "lucide-react";
export default function CodeBlock({ source, language = "jsx" }) {
  const [status, set] = useState("Copy");
  async function copy() {
    try {
      await navigator.clipboard.writeText(source);
      set("Copied");
    } catch {
      set("Select text to copy");
    }
  }
  return (
    <div className="code">
      <button onClick={copy}>
        <Copy />
        {status}
      </button>
      <pre>
        <code
          dangerouslySetInnerHTML={{
            __html: Prism.highlight(
              source,
              Prism.languages[language],
              language,
            ),
          }}
        />
      </pre>
    </div>
  );
}
