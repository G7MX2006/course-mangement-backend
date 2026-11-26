import { addCourse, getCourses, getCourse, getMyCourses, editCourse, removeCourse, changeCourseStatus } from "./course.service.js";

export const create = async (req, res) => {
  try { res.status(201).json({ message: "Course created", course: await addCourse(req.body, req.user._id) }); }
  catch (e) { res.status(400).json({ message: e.message }); }
};
export const getAll = async (req, res) => {
  try { res.json(await getCourses(req.query)); } catch (e) { res.status(500).json({ message: e.message }); }
};
export const getOne = async (req, res) => {
  try { res.json({ course: await getCourse(req.params.id) }); } catch (e) { res.status(404).json({ message: e.message }); }
};
export const getMine = async (req, res) => {
  try { res.json({ courses: await getMyCourses(req.user._id) }); } catch (e) { res.status(500).json({ message: e.message }); }
};
export const update = async (req, res) => {
  try { res.json({ message: "Course updated", course: await editCourse(req.params.id, req.body, req.user._id) }); }
  catch (e) { res.status(400).json({ message: e.message }); }
};
export const remove = async (req, res) => {
  try {
    const result = await removeCourse(req.params.id, req.user._id);
    res.json({ message: result.action === "archived" ? "Course archived because it has related data" : "Course deleted", ...result });
  } catch (e) { res.status(400).json({ message: e.message }); }
};
export const updateStatus = async (req, res) => {
  try { res.json({ message: "Course status updated", course: await changeCourseStatus(req.params.id, req.body.status, req.user._id) }); }
  catch (e) { res.status(400).json({ message: e.message }); }
};
