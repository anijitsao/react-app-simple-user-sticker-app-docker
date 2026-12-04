import { describe, expect, test } from "vitest";
import { screen, render } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

import App from "../App";

describe("App component", () => {
  test("testing App render", () => {
    render(<App />);
    expect(screen.getByText("User sticker")).toBeInTheDocument();
  });
});
