import { NextResponse } from "next/server";
import { JWTMiddleware } from "@/middlewares/auth.middleware";

export async function proxy(req) {
  /**
   *
   * For multiple middlewares import and use them in this single proxy() function
   * As Next JS doesn't support multiple middlewares like Express JS app.use()
   */
  const authResponse = await JWTMiddleware(req);
  if (authResponse) {
    return authResponse;
  }

  // Allow the request to continue as normal
  return NextResponse.next();
}

export const config = {
  matcher: ["/api/users/:path*"], // to stop an UI route add "/users/:path*"
};
