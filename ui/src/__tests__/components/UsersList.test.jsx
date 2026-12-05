import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { screen, render, cleanup, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

import UsersList from "../../components/UsersList";

describe("UsersList component", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    cleanup();
    vi.restoreAllMocks();
  });

  test("testing UsersList render", () => {
    render(<UsersList />);
    // expect(screen.getByText("User sticker")).toBeInTheDocument();
  });

  test("testing when fetch resolves some data", async () => {
    const mockedUsers = [{ _id: 1, name: "John Doe", designation: "Singer" }];
    vi.mocked(fetch).mockResolvedValueOnce({
      status: 200,
      ok: true,
      json: () => Promise.resolve(mockedUsers),
    });

    render(<UsersList />);
    expect(screen.queryByText("Loading users...")).toBeInTheDocument();
    expect(await screen.findByText("Singer")).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledOnce();
  });

  test("testing when fetch fails", async () => {
    const mockedUsers = [];
    vi.mocked(fetch).mockResolvedValueOnce({
      status: 500,
      ok: false,
      json: () => Promise.resolve(mockedUsers),
    });

    render(<UsersList />);
    expect(screen.queryByText("Loading users...")).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledOnce();
  });

  test("testing the Scroll event", () => {
    render(<UsersList />);

    // testing with default scroll 0, 0, 0 of jsdom
    const scrollBars = screen.getByTestId("users-list-container");
    fireEvent.scroll(scrollBars);
  });
});
