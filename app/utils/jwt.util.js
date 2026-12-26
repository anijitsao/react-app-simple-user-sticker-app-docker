import jwt from "jsonwebtoken";

export function generateToken(payload) {
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRY_TIME,
    algorithm: process.env.JWT_SIGNING_ALGORITHM,
  });

  return token;
}

export function verifyToken(token) {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded;
  } catch (err) {
    throw {
      name: "JWTError",
      message: "Token is Expired. Please Authenticate the user.",
    };
  }
}

export function extractToken(authHeader) {
  const token = authHeader.replace("Bearer ", "");
  return token;
}

export function verifyJWTAction(token) {
  const decodedData = token && verifyToken(token);
  if (!token || decodedData.user !== "admin") {
    throw {
      name: "JWTError",
      status: 401,
      message: "Token is Expired. Please Authenticate the user.",
    };
  }
}
