import { it, expect, vi, afterEach, beforeEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import "@testing-library/jest-dom/vitest";
const catalog = JSON.stringify([
  { id: 1, name: "Test", category: "Paper", price: 5 },
]);
import App from "./App";
import Shop from "./course/29-final-project/Shop";
import Manager from "./course/20-crud-operations/Example03";
import lessons from "./data/courseData";
const modules = import.meta.glob([
  "./course/**/*.{jsx,tsx}",
  "!./course/**/*.test.jsx",
  "!./course/**/index.jsx",
]);
beforeEach(() => {
  vi.stubGlobal("scrollTo", vi.fn());
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({ ok: true, json: async () => JSON.parse(catalog) })),
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
it("persists progress and shows quiz feedback", async () => {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={["/lesson/1"]}>
      <App />
    </MemoryRouter>,
  );
  await user.click(
    await screen.findByText("Mark as completed", {}, { timeout: 18000 }),
  );
  expect(localStorage.getItem("learnora.progress")).toBe("[1]");
  await user.click(screen.getByText("Quiz"));
  await user.click(screen.getAllByText("React library")[0]);
  expect(screen.getByRole("status")).toHaveTextContent("Correct");
});
it("creates, edits, searches and deletes students", async () => {
  const user = userEvent.setup();
  render(<Manager />);
  const name = screen.getByLabelText("Student");
  await user.type(name, "Newbie");
  await user.click(screen.getByText("Add"));
  await user.type(screen.getByLabelText("Search students"), "New");
  await user.click(screen.getByText("Edit"));
  await user.type(name, " B");
  await user.click(screen.getByText("Update"));
  expect(screen.getByText(/Newbie B/)).toBeVisible();
  await user.click(screen.getByText("Delete"));
  expect(screen.getByText("No students")).toBeVisible();
});
it("completes a simulated purchase", async () => {
  const user = userEvent.setup();
  render(<Shop />);
  await user.click(await screen.findByText("Shop collection"));
  await user.click(screen.getAllByText("Add to cart")[0]);
  await user.click(screen.getByText("Cart (1)"));
  await user.click(screen.getByText("Sign in for checkout"));
  await user.type(screen.getByLabelText("Demo alias"), "test");
  await user.click(screen.getByText("Register"));
  await user.click(screen.getByText("Checkout"));
  await user.click(screen.getByText("Place demo order"));
  expect(screen.getByRole("status")).toHaveTextContent("confirmed");
});
for (const lesson of lessons)
  it("mounts day " + lesson.day + " examples and solution", async () => {
    expect(lesson.terms).toHaveLength(5);
    for (const demo of lesson.demos) {
      const { default: View } =
        await modules["./course/" + lesson.folder + "/" + demo.file]();
      const result = render(
        <MemoryRouter initialEntries={["/lesson/" + lesson.day]}>
          <Routes>
            <Route path="/lesson/:day/*" element={<View />} />
          </Routes>
        </MemoryRouter>,
      );
      expect(
        result.container.textContent || result.container.childElementCount,
      ).toBeTruthy();
      result.unmount();
    }
  });
