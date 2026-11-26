import { addReview, getReviews, editReview, removeReview } from "./review.service.js";

export const create = async (req, res) => {
  try { res.status(201).json({ message: "Review created", review: await addReview(req.user._id, req.body.courseId, req.body) }); }
  catch (e) { res.status(400).json({ message: e.message }); }
};
export const getByCourse = async (req, res) => {
  try { res.json(await getReviews(req.params.courseId, req.query)); }
  catch (e) { res.status(404).json({ message: e.message }); }
};
export const update = async (req, res) => {
  try { res.json({ message: "Review updated", review: await editReview(req.params.id, req.user._id, req.body) }); }
  catch (e) { res.status(400).json({ message: e.message }); }
};
export const remove = async (req, res) => {
  try { await removeReview(req.params.id, req.user); res.json({ message: "Review deleted" }); }
  catch (e) { res.status(400).json({ message: e.message }); }
};
