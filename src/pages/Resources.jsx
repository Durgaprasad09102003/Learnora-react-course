import Markdown from "react-markdown";
import commandsText from "../../COMMANDS.md?raw";
import syllabus from "../../COURSE_GUIDE.md?raw";
import plan from "../../INSTRUCTOR_GUIDE.md?raw";
import CodeBlock from "../components/CodeBlock";
export default function Resources({ commands }) {
  return (
    <article className="wrap reading">
      {commands ? (
        <Markdown
          components={{
            pre: ({ children }) => (
              <CodeBlock
                source={String(children.props.children)}
                language="bash"
              />
            ),
          }}
        >
          {commandsText}
        </Markdown>
      ) : (
        <>
          <h1>Resources</h1>
          <p>
            <a href="https://react.dev/learn">React handbook</a> ·{" "}
            <a href="https://vite.dev/guide/">Vite guide</a> ·{" "}
            <a href="https://testing-library.com/docs/react-testing-library/intro/">
              Testing Library
            </a>
          </p>
          <details>
            <summary>Instructor guide</summary>
            <Markdown>{plan}</Markdown>
          </details>
          <Markdown>{syllabus}</Markdown>
        </>
      )}
    </article>
  );
}
