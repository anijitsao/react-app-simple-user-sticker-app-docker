import { NextResponse } from "next/server";
import { getAllUsers } from "services/db.service";

// server functions or Route Handlers in Next JS
export async function GET(req, context) {
  try {
    const pathParams = await context.params;
    const users = await getAllUsers(Number(pathParams.id));

    console.log("All users", users);
    return NextResponse.json(
      { data: { users } },
      {
        status: 200,
      },
    );
  } catch (err) {
    return NextResponse.json({
      error: {
        message: "Unable to fetch users",
        error: err.message,
      },
    });
  }
}
