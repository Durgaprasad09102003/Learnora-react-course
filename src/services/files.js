import { lazy } from "react";
// Vite imports the same files as runnable modules and as plain text.
const modules = import.meta.glob([
  "../course/**/*.{jsx,tsx}",
  "!../course/**/*.test.jsx",
  "!../course/**/index.jsx",
]);
export const views = Object.fromEntries(
  Object.entries(modules).map(([path, load]) => [path, lazy(load)]),
);
export const sources = import.meta.glob(
  ["../course/**/*.{jsx,tsx,md}", "../store/shop.js", "../hooks/index.js"],
  { query: "?raw", import: "default", eager: true },
);
