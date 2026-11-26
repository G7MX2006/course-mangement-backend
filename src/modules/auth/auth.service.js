import jwt from "jsonwebtoken";
import {
  createUser, findUserByEmail, findUserByEmailWithPassword
} from "./auth.repository.js";

const createToken = (id) => {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not configured");
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

export const registerUser = async (data) => {
  const email = (data.email || "").trim().toLowerCase();
  if (!email) throw new Error("Email is required");
  if (!data.password) throw new Error("Password is required");
  if (!data.firstName || !data.secondName) throw new Error("First name and second name are required");

  const existing = await findUserByEmail(email);
  if (existing) throw new Error("Email is already registered");

  const user = await createUser({
    firstName: data.firstName,
    secondName: data.secondName,
    email,
    password: data.password
  });

  return { user, token: createToken(user._id) };
};

export const loginUser = async ({ email, password }) => {
  if (!email || !password) throw new Error("Email and password are required");
  const normalized = email.trim().toLowerCase();
  const user = await findUserByEmailWithPassword(normalized);
  if (!user || !(await user.comparePassword(password))) {
    throw new Error("Invalid email or password");
  }
  if (user.status !== "active") throw new Error("This account is inactive");

  return { user, token: createToken(user._id) };
};
