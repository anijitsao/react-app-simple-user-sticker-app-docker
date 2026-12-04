import { describe, expect, test } from "vitest";
import { screen, render } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

import Title from "../../components/Title";

describe("Title component", () => {
  test("testing Title render", () => {
    render(<Title />);
    expect(screen.getByText("User sticker")).toBeInTheDocument();
  });
});
