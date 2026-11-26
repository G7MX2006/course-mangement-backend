import Category from "../../database/models/category.model.js";
import Course from "../../database/models/course.model.js";

export const createCategory = (data) => Category.create(data);
export const findAllCategories = () => Category.find().sort({ title: 1 });
export const findCategoryById = (id) => Category.findById(id);
// Case-insensitive title match
export const findCategoryByTitle = (title) =>
  Category.findOne({ title: new RegExp(`^${title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") });
export const findCoursesByCategory = (categoryId) => Course.exists({ categoryId });
export const updateCategory = (id, data) => Category.findByIdAndUpdate(id, data, { new: true, runValidators: true });
export const deleteCategory = (id) => Category.findByIdAndDelete(id);
