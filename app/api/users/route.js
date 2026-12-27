import { sendResponse } from "@/utils/response.utils";

// server functions or Route Handlers in Next JS
export function GET(req) {
  const { searchParams } = new URL(req.url);
  let queryParams = {};
  searchParams.forEach((value, key) => {
    queryParams[key] = value;
  });

  return sendResponse(process.env.SUCCESS, {
    data: { message: "API reached", queryParams },
  });
}
