import { NextResponse } from "next/server";
export function sendResponse(status, data) {
  return NextResponse.json(data, {
    status: Number(status),
  });
}
