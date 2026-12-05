import { describe, test, expect, vi } from "vitest";

import router from "../../routes/user.routes.js";
import request from "supertest";
import express from "express";
import { getAllUsers } from "../../services/users.service.js";

vi.mock("../../services/users.service.js", () => {
  return {
    getAllUsers: vi.fn(),
  };
});

function createTestApp() {
  const app = express();
  app.use(express.json());
  app.use("/services", router);
  return app;
}

describe("User Routes", () => {
  test("testing when it fetch records", async () => {
    const app = createTestApp();

    getAllUsers.mockImplementation((req, res) => {
      res.status(200).json({
        users: [{ _id: 1, name: "John Doe", desiganation: "Singer" }],
      });
    });

    const response = await request(app).get("/services/get-all-users/0");
    expect(response.status).toBe(200);
  });
});
