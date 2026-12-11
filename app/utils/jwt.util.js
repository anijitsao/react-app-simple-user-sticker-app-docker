import jwt from "jsonwebtoken";

export function generateToken(payload) {
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "15m",
    algorithm: process.env.JWT_SIGNING_ALGORITHM,
  });

  return token;
}

export function verifyToken(token) {
  const decoded = jwt.verify(token, process.env.JWT_SIGNING_ALGORITHM);
  console.log("decoded", decoded);

  return decoded;
}
