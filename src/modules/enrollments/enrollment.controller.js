import { enrollStudent, getMyEnrollments, getMyEnrollment, cancelEnrollment } from "./enrollment.service.js";

export const enroll = async (req, res) => {
  try { res.status(201).json({ message: "Enrolled successfully", enrollment: await enrollStudent(req.user._id, req.params.courseId) }); }
  catch (e) { res.status(400).json({ message: e.message }); }
};
export const getMine = async (req, res) => {
  try { res.json({ enrollments: await getMyEnrollments(req.user._id) }); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
export const getOne = async (req, res) => {
  try { res.json({ enrollment: await getMyEnrollment(req.user._id, req.params.courseId) }); }
  catch (e) { res.status(404).json({ message: e.message }); }
};
export const cancel = async (req, res) => {
  try { res.json({ message: "Enrollment cancelled", enrollment: await cancelEnrollment(req.user._id, req.params.courseId) }); }
  catch (e) { res.status(400).json({ message: e.message }); }
};
