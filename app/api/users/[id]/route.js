import { NextResponse } from "next/server";
import { getAllUsers } from "services/db.service";
import { sendResponse } from "utils/response.utils";

// server functions or Route Handlers in Next JS
export async function GET(req, context) {
  try {
    const pathParams = await context.params;
    const users = await getAllUsers(Number(pathParams.id));

    return sendResponse(process.env.SUCCESS, { data: { users } });
  } catch (err) {
    return sendResponse(process.env.NOT_FOUND, {
      error: {
        message: "Unable to fetch users",
        error: err.message,
      },
    });
  }
}
