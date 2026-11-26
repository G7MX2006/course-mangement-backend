import User from "../../database/models/user.model.js";

export const findUserByEmail = (email) => User.findOne({ email });
export const findUserByEmailWithPassword = (email) => User.findOne({ email }).select("+password");
export const findUserById = (id) => User.findById(id);
export const createUser = (data) => User.create(data);
