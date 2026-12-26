import { sendResponse } from "utils/response.utils.js";
import { generateToken } from "utils/jwt.util.js";
import { cookies } from "next/headers";

export async function POST() {
  const payload = { user: "admin" };
  const token = generateToken(payload);
  const cookieStore = await cookies();
  cookieStore.set("token", token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  return sendResponse(process.env.SUCCESS, { data: { token } });
}
