import { expect, it, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { sum } from "./Example01";
import Score from "./Example02";
import { Result } from "./Example03";
afterEach(cleanup);
it("adds two scores", () => expect(sum(2, 3)).toBe(5));
it("increments the visible score", async () => {
  render(<Score />);
  await userEvent.click(screen.getByRole("button"));
  expect(screen.getByRole("button")).toHaveTextContent("Score 1");
});
it("handles a rejected request", async () => {
  const request = vi.fn().mockRejectedValue(Error("offline"));
  render(<Result request={request} />);
  await userEvent.click(screen.getByRole("button"));
  expect(await screen.findByText(/Failed/)).toBeVisible();
  expect(request).toHaveBeenCalledOnce();
});
