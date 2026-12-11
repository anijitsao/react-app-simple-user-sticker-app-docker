import { sendResponse } from "utils/response.utils.js";
import { generateToken } from "utils/jwt.util.js";

export function POST() {
  const payload = { user: "admin" };
  const token = generateToken(payload);
  return sendResponse(process.env.SUCCESS, { data: { token } });
}
