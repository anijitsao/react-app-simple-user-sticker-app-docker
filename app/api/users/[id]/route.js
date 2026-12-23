import { getAllUsers, getUserById } from "services/db.service";
import { sendResponse } from "utils/response.utils";

// server functions or Route Handlers in Next JS
export async function GET(req, context) {
  try {
    const pathParams = await context.params;
    console.log("pararms", pathParams);
    const pattern = /^[a-z|0-9]{24}$/i;
    console.log("Is it id: ", pattern.test(pathParams.id));
    if (pattern.test(pathParams.id)) {
      const user = await getUserById(pathParams.id);
      console.log("details: ", user);
      return sendResponse(process.env.SUCCESS, { data: { user } });
    } else {
      const users = await getAllUsers(Number(pathParams.id));

      return sendResponse(process.env.SUCCESS, { data: { users } });
    }
  } catch (err) {
    return sendResponse(process.env.NOT_FOUND, {
      error: {
        message: err.message,
      },
    });
  }
}
