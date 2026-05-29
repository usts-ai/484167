import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche le nom de la marque", () => {
  render(<App />);
  expect(screen.getAllByText(/Sakura Rolls/i).length).toBeGreaterThan(0);
});
