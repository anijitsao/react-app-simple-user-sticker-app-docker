import { NextResponse } from "next/server";

export function proxy(req) {
  // console.log("req in JWT middleware", req);
  console.log(
    "headers in JWT middleware: --->",
    req.headers.get("authorization"),
  );

  // Allow the request to continue as normal
  return NextResponse.next();
}

export const config = {
  matcher: ["/api/users/:path*", "/users/:path*"],
};
