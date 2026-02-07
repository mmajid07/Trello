import bcrypt from "bcryptjs";
import { generateTokens } from "../utils/token.js";
import userModel from "../models/user.model.js";
export const register = async (req, res) => {
  const hash = await bcrypt.hash(req.body.password, 10);
  const user = await userModel.create({
    email: req.body.email,
    passwordHash: hash,
  });
  res.json(generateTokens({ id: user._id, email: user.email }));
};

export const login = async (req, res) => {
  const user = await userModel.findOne({ email: req.body.email });
  if (!user) return res.sendStatus(401);

  const ok = await bcrypt.compare(req.body.password, user.passwordHash);
  if (!ok) return res.sendStatus(401);

  res.json(generateTokens({ id: user._id, email: user.email }));
};
