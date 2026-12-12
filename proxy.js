import { NextResponse } from "next/server";

export function proxy(req) {
  const token = req.headers.get("authorization");
  if (!token) {
    /*  send FORBIDDEN response, but in our case it is the home component
     so verify the token in Server Action instead of proxy and middlewares

     For multiple middlewares import and use them in this single proxy() function
     As Next JS doesn't support multiple middlewares like Express JS app.use()

    */
    // return NextResponse.json({ message: "UNATHORIZED" }, { status: 401 });
  }

  // Allow the request to continue as normal
  return NextResponse.next();
}

export const config = {
  matcher: ["/api/users/:path*", "/users/:path*"],
};
