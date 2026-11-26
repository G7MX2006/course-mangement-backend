import {
  getUsers,
  getUserProfile,
  updateMyProfile,
  updateUserRole,
  updateUserStatus,
  removeUser,
  changePassword
} from "./user.service.js";

export const getMe = async (req, res) => {
  try {
    res.status(200).json({ user: await getUserProfile(req.user._id) });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const updateMe = async (req, res) => {
  try {
    const user = await updateMyProfile(req.user._id, req.body);
    res.status(200).json({ message: "Profile updated successfully", user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const changeMyPassword = async (req, res) => {
  try {
    const result = await changePassword(req.user._id, req.body.currentPassword, req.body.newPassword);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getAll = async (req, res) => {
  try {
    const result = await getUsers({ page: req.query.page, limit: req.query.limit });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getOne = async (req, res) => {
  try {
    const user = await getUserProfile(req.params.id);
    res.status(200).json({ user });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const changeRole = async (req, res) => {
  try {
    const user = await updateUserRole(req.params.id, req.body.role, req.user._id);
    res.status(200).json({ message: "User role updated successfully", user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const changeStatus = async (req, res) => {
  try {
    const user = await updateUserStatus(req.params.id, req.body.status, req.user._id);
    res.status(200).json({ message: "User status updated successfully", user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const remove = async (req, res) => {
  try {
    const user = await removeUser(req.params.id, req.user._id);
    res.status(200).json({ message: "User deactivated successfully", user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
