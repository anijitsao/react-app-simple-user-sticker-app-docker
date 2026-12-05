import { describe, expect, test, vi, beforeEach } from "vitest";
import { getAllUsers } from "../../services/users.service.js";
import {
  createConnectionToDB,
  closeConnectionToDB,
  selectDB,
} from "../../utils/db.utils.js";

vi.mock("../../utils/db.utils.js", () => ({
  createConnectionToDB: vi.fn(),
  closeConnectionToDB: vi.fn(),
  selectDB: vi.fn(),
}));

vi.mock("../../utils/logs.utils.js", () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
  },
}));

function createMockRes() {
  const res = {};
  res.status = vi.fn(() => res);
  res.json = vi.fn(() => res);
  return res;
}

describe("User Service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const mockedReq = { params: { records: 0 } };
  const mockedRes = createMockRes();

  test("testing getAllUsers success", async () => {
    const mockedUsers = [{ _id: 1, name: "John Doe", designation: "Singer" }];

    // mocking all the db methods
    const toArray = vi.fn().mockResolvedValue(mockedUsers);
    const limit = vi.fn(() => ({ toArray }));
    const skip = vi.fn(() => ({ limit }));
    const sort = vi.fn(() => ({ skip }));
    const find = vi.fn(() => ({ sort }));
    const collection = vi.fn(() => ({ find }));
    const mockDb = { collection };

    const mockConnection = { close: vi.fn() };
    createConnectionToDB.mockReturnValue(mockConnection);
    selectDB.mockReturnValue(mockDb);
    closeConnectionToDB.mockResolvedValue("success");

    await getAllUsers(mockedReq, mockedRes);

    expect(createConnectionToDB).toHaveBeenCalledTimes(1);
    expect(selectDB).toHaveBeenCalledTimes(1);
    expect(find).toHaveBeenCalledWith(
      {},
      { projection: { name: 1, designation: 1, _id: 1, password: 0 } },
    );
    expect(toArray).toHaveBeenCalledTimes(1);
    expect(mockedRes.json).toHaveBeenCalledWith(mockedUsers);
    expect(closeConnectionToDB).toHaveBeenCalledWith(mockConnection);
  });

  test("testing when createConnectionToDB fails", async () => {
    const mockConnection = { close: vi.fn() };
    createConnectionToDB.mockReturnValue(mockConnection);
    selectDB.mockReturnValue("Fails to selectDB");

    await getAllUsers(mockedReq, mockedRes);
    closeConnectionToDB.mockResolvedValue("success");

    expect(mockedRes.status).toHaveBeenCalledWith(Number(process.env.SERVER_ERR));
    expect(closeConnectionToDB).toHaveBeenCalled();
  });
});
