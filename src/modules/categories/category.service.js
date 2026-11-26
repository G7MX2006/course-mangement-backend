import {
  createCategory, findAllCategories, findCategoryById, findCategoryByTitle,
  findCoursesByCategory, updateCategory, deleteCategory
} from "./category.repository.js";

const normalizeTitle = (title) => (title || "").trim();

export const addCategory = async (data, adminId) => {
  const title = normalizeTitle(data.title);
  if (!title || title.length < 3) throw new Error("Category title must be at least 3 characters");
  const existing = await findCategoryByTitle(title);
  if (existing) throw new Error("Category title already exists");
  return createCategory({ title, image: data.image ?? null, adminId });
};

export const getCategories = () => findAllCategories();

export const getCategory = async (id) => {
  const category = await findCategoryById(id);
  if (!category) throw new Error("Category not found");
  return category;
};

export const editCategory = async (id, data) => {
  const category = await findCategoryById(id);
  if (!category) throw new Error("Category not found");

  const allowed = {};
  if (data.title !== undefined) {
    const title = normalizeTitle(data.title);
    if (!title || title.length < 3) throw new Error("Category title must be at least 3 characters");
    if (title.toLowerCase() !== category.title.toLowerCase()) {
      const duplicate = await findCategoryByTitle(title);
      if (duplicate) throw new Error("Category title already exists");
    }
    allowed.title = title;
  }
  if (data.image !== undefined) allowed.image = data.image;
  // adminId is intentionally not updatable
  return updateCategory(id, allowed);
};

export const removeCategory = async (id) => {
  const category = await findCategoryById(id);
  if (!category) throw new Error("Category not found");
  if (await findCoursesByCategory(id)) throw new Error("Cannot delete category while it has courses");
  return deleteCategory(id);
};
