"use server";

import { getAllUsers } from "services/db.service";
import { verifyToken } from "utils/jwt.util";

export async function fetchUsers(skipRecords = 0, token) {
  const decodedData = token && verifyToken(token);
  if (!token || decodedData.user !== "admin") {
    return {
      status: 401,
      message: "Token is Expired. Please Authenticate the user.",
    };
  }
  const users = await getAllUsers(skipRecords);
  users.forEach(function (user) {
    // changing the _id field to string as Next JS expects it
    user._id = user._id.toString();
  });
  return users;
}
