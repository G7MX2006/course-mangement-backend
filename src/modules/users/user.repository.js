import User from "../../database/models/user.model.js";

export const findUsers = async ({ skip = 0, limit = 20 } = {}) => {
  const [users, total] = await Promise.all([
    User.find().select("-password").sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments()
  ]);
  return { users, total };
};

export const findUser = (id) => User.findById(id).select("-password");

export const findUserWithPassword = (id) => User.findById(id).select("+password");

export const updateUser = (id, data) =>
  User.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true
  }).select("-password");

export const deleteUser = (id) => User.findByIdAndDelete(id);

export const countActiveAdmins = () =>
  User.countDocuments({ role: "admin", status: "active" });
