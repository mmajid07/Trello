import jwt from "jsonwebtoken";
import { ACCESS_SECRET, REFRESH_SECRET } from "../config/jwt.js";

export const generateTokens = (user) => ({
  accessToken: jwt.sign(user, ACCESS_SECRET, { expiresIn: "15m" }),
  refreshToken: jwt.sign(user, REFRESH_SECRET, { expiresIn: "7d" }),
});
