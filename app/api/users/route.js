import { serialize } from "mongodb";
import { NextResponse } from "next/server";

// server functions or Route Handlers in Next JS
export function GET(req) {
  const { searchParams } = new URL(req.url);
  let queryParams = {};
  searchParams.forEach((value, key) => {
    queryParams[key] = value;
  });

  return NextResponse.json(
    { data: { message: "API reached", queryParams } },
    {
      status: 200,
    },
  );
}
