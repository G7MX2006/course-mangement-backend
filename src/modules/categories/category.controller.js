import { addCategory, getCategories, getCategory, editCategory, removeCategory } from "./category.service.js";

export const create = async (req, res) => {
  try { const category = await addCategory(req.body, req.user._id); res.status(201).json({ message: "Category created", category }); }
  catch (e) { res.status(400).json({ message: e.message }); }
};
export const getAll = async (req, res) => {
  try { res.json({ categories: await getCategories() }); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
export const getOne = async (req, res) => {
  try { res.json({ category: await getCategory(req.params.id) }); }
  catch (e) { res.status(404).json({ message: e.message }); }
};
export const update = async (req, res) => {
  try { res.json({ message: "Category updated", category: await editCategory(req.params.id, req.body) }); }
  catch (e) { res.status(400).json({ message: e.message }); }
};
export const remove = async (req, res) => {
  try { await removeCategory(req.params.id); res.json({ message: "Category deleted" }); }
  catch (e) { res.status(400).json({ message: e.message }); }
};
