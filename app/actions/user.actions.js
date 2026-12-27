"use server";

import { getAllUsers, getUserById } from "@/services/db.service";
import { verifyJWTAction, verifyToken } from "@/utils/jwt.util";

// revalidate cache
// import { revalidatePath } from "next/cache";

export async function fetchUsers(skipRecords = 0, token) {
  const decodedData = token && verifyToken(token);
  if (!token || decodedData.user !== "admin") {
    return {
      status: 401,
      message: "Token is Expired. Please Authenticate the user.",
    };
  }
  const users = await getAllUsers(skipRecords);
  convertObjectIDToString(users);
  // revalidate using Next JS Server actions
  // revalidatePath("/")
  return users;
}

export async function fetchUserById(userId, token) {
  verifyJWTAction(token);
  const user = await getUserById(userId);
  convertObjectIDToString(user);
  return user;
}

function convertObjectIDToString(data) {
  if (typeof data == "object") {
    data._id = data._id.toString();
  } else {
    data.forEach(function (ele) {
      // changing the _id field to string as Next JS expects it
      ele._id = ele._id.toString();
    });
  }
}
