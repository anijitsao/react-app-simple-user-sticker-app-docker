import {
  selectDB,
  createConnectionToDB,
  closeConnectionToDB,
} from "../../utils/db.utils.js";

import { describe, test, expect, vi } from "vitest";

describe("closeConnectionToDB", () => {
  test("testing closeConnectionToDB", async () => {
    const mockConnection = { close: vi.fn() };
    await closeConnectionToDB(mockConnection);
    expect(mockConnection.close).toHaveBeenCalled();
  });

  test("testing selectDB", () => {
    const mockConnection = { db: vi.fn() };
    selectDB(mockConnection, "allapps");
    expect(mockConnection.db).toHaveBeenCalled();
  });

  test("testing createConnectionToDB", () => {
    class mockDbClient {
      constructor(url) {
        this.url = url;
      }
    }

    const mockUrl = "http://some.db.path";
    const connection = createConnectionToDB(mockDbClient, mockUrl);
    expect(connection.url).toBe(mockUrl);
  });
});
