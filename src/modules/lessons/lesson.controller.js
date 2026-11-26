import { addLesson, getCourseLessons, getLesson, editLesson, removeLesson, completeLesson } from "./lesson.service.js";

export const create = async (req, res) => {
  try { res.status(201).json({ message: "Lesson created successfully", lesson: await addLesson(req.body, req.user._id) }); }
  catch (e) { res.status(400).json({ message: e.message }); }
};
export const getAll = async (req, res) => {
  try { res.json({ lessons: await getCourseLessons(req.params.courseId, req.user) }); }
  catch (e) { res.status(403).json({ message: e.message }); }
};
export const getOne = async (req, res) => {
  try { res.json({ lesson: await getLesson(req.params.id, req.user) }); }
  catch (e) { res.status(403).json({ message: e.message }); }
};
export const update = async (req, res) => {
  try { res.json({ message: "Lesson updated", lesson: await editLesson(req.params.id, req.body, req.user._id) }); }
  catch (e) { res.status(400).json({ message: e.message }); }
};
export const remove = async (req, res) => {
  try { await removeLesson(req.params.id, req.user._id); res.json({ message: "Lesson deleted" }); }
  catch (e) { res.status(400).json({ message: e.message }); }
};
export const complete = async (req, res) => {
  try { res.json(await completeLesson(req.params.id, req.user)); }
  catch (e) { res.status(400).json({ message: e.message }); }
};
