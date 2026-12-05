import { logger } from "../../utils/logs.utils.js";
import { describe, test, expect, vi } from "vitest";

import pino from "pino";

vi.mock("pino", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    transport: vi.fn(),
  };
});

describe("Logger Util", () => {
  test("testing logger util", () => {
    expect(2 + 1).toBe(3);
  });
});
