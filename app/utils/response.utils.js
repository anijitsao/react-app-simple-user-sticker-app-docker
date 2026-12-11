import { NextResponse } from "next/server";
export function sendResponse(status, data, contentType = "application/json") {
  return NextResponse.json(data, {
    status,
    headers: {
      "content-type": contentType,
    },
  });
}
