import {
  findUsers,
  findUser,
  updateUser,
  deleteUser,
  countActiveAdmins,
  findUserWithPassword
} from "./user.repository.js";
import bcrypt from "bcryptjs";

export const getUsers = async ({ page = 1, limit = 20 } = {}) => {
  const p = Math.max(1, Number(page) || 1);
  const l = Math.min(100, Math.max(1, Number(limit) || 20));
  const skip = (p - 1) * l;
  const { users, total } = await findUsers({ skip, limit: l });
  return {
    users,
    page: p,
    limit: l,
    total,
    totalPages: Math.ceil(total / l) || 1
  };
};

export const getUserProfile = async (id) => {
  const user = await findUser(id);
  if (!user) throw new Error("User not found");
  return user;
};

export const updateMyProfile = async (id, data) => {
  const allowed = {};
  if (data.firstName !== undefined) allowed.firstName = data.firstName;
  if (data.secondName !== undefined) allowed.secondName = data.secondName;
  if (data.image !== undefined) allowed.image = data.image;
  // role and status are intentionally ignored
  return updateUser(id, allowed);
};

export const changePassword = async (id, currentPassword, newPassword) => {
  if (!currentPassword || !newPassword) throw new Error("Current password and new password are required");
  const user = await findUserWithPassword(id);
  if (!user) throw new Error("User not found");
  if (!(await user.comparePassword(currentPassword))) throw new Error("Current password is incorrect");
  user.password = newPassword;
  await user.save();
  return { message: "Password changed successfully" };
};

export const updateUserRole = async (id, role, adminId) => {
  const allowedRoles = ["student", "instructor", "admin"];
  if (!allowedRoles.includes(role)) throw new Error("Invalid user role");

  const user = await findUser(id);
  if (!user) throw new Error("User not found");

  if (String(id) === String(adminId)) throw new Error("You cannot change your own role");

  if (user.role === "admin" && role !== "admin") {
    const activeAdmins = await countActiveAdmins();
    if (activeAdmins <= 1) throw new Error("Cannot change role of the last active admin");
  }

  return updateUser(id, { role });
};

export const updateUserStatus = async (id, status, adminId) => {
  const allowedStatuses = ["active", "inactive"];
  if (!allowedStatuses.includes(status)) throw new Error("Invalid user status");

  const user = await findUser(id);
  if (!user) throw new Error("User not found");

  if (String(id) === String(adminId)) throw new Error("You cannot change your own status");

  if (user.role === "admin" && status === "inactive") {
    const activeAdmins = await countActiveAdmins();
    if (activeAdmins <= 1) throw new Error("Cannot deactivate the last active admin");
  }

  return updateUser(id, { status });
};

export const removeUser = async (id, adminId) => {
  const user = await findUser(id);
  if (!user) throw new Error("User not found");

  if (String(id) === String(adminId)) throw new Error("You cannot delete your own account");

  if (user.role === "admin") {
    const activeAdmins = await countActiveAdmins();
    if (user.status === "active" && activeAdmins <= 1) {
      throw new Error("Cannot delete the last active admin");
    }
  }

  // Soft-delete: set inactive instead of hard delete to preserve educational data
  return updateUser(id, { status: "inactive" });
};
