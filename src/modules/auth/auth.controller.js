import { registerUser, loginUser } from "./auth.service.js";

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 30 * 24 * 60 * 60 * 1000,
});
const publicUser = (user) => ({
  _id: user._id,
  firstName: user.firstName,
  secondName: user.secondName,
  email: user.email,
  image: user.image,
  role: user.role,
  status: user.status,
});

export const register = async (req, res) => {
  try {
    const result = await registerUser(req.body);
    res.cookie("token", result.token, cookieOptions());
    res.status(201).json({
      message: "Account created successfully",
      user: publicUser(result.user),
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const result = await loginUser(req.body);
    res.cookie("token", result.token, cookieOptions());
    res.status(200).json({
      message: "Logged in successfully",
      user: publicUser(result.user),
    });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};

export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  });

  res.status(200).json({ message: "Logged out successfully" });
};

export const getMe = (req, res) =>
  res.status(200).json({ user: publicUser(req.user) });
