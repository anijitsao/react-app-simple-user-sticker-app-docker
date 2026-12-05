import { describe, expect, test } from "vitest";
import { screen, render } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

import ShowUser from "../../components/ShowUser";

describe("ShowUser component", () => {
  test("testing ShowUser render", () => {
    render(<ShowUser name={"John Doe"} designation={"Singer"} />);
    expect(screen.getByText("Singer")).toBeInTheDocument();
    expect(screen.getByText("JD")).toBeInTheDocument();
  });
});
