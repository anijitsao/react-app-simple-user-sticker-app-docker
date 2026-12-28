import { cookies } from "next/headers";
import { verifyToken } from "@/utils/jwt.util";
import { sendResponse } from "@/utils/response.utils";

export async function JWTMiddleware(req) {
  const { UNAUTHORIZED_ERR, FORBIDDEN_ERR } = process.env;
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return sendResponse(UNAUTHORIZED_ERR, {
        error: {
          message: `JWTError: Token is Expired. Please Authenticate the user`,
        },
      });
    }
    // const token = extractToken(authHeader);
    const decoded = verifyToken(token);
    if (decoded?.user !== "admin") {
      return sendResponse(FORBIDDEN_ERR, {
        error: { message: `JWTError: User is not Authorized for the process` },
      });
    }
    return null;
  } catch (err) {
    console.log("Error Details: ", `${err.name}: ${err.message}`);
    return sendResponse(UNAUTHORIZED_ERR, {
      error: { message: `${err.name}: ${err.message}` },
    });
    // throw { name: err.name, message: err.message };
  }
}
