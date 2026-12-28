import { cookies } from "next/headers";
import { sendResponse } from "@/utils/response.utils.js";
import { generateToken } from "@/utils/jwt.util.js";

export async function POST() {
  const payload = { user: "admin" };
  const token = generateToken(payload);
  const cookieStore = await cookies();
  cookieStore.set("token", token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 15 // 15 min
  });
  return sendResponse(process.env.SUCCESS, { data: { message: "success" } });
}
