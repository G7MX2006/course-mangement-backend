import mongoose from "mongoose";
import Review from "../../database/models/review.model.js";

export const createReview = (data) => Review.create(data);
export const findReview = (studentId, courseId) => Review.findOne({ studentId, courseId });
export const findReviewById = (id) => Review.findById(id);

export const findCourseReviews = async (courseId, { page = 1, limit = 10, countOnly = false } = {}) => {
  if (countOnly) return Review.countDocuments({ courseId });
  const skip = (page - 1) * limit;
  return Review.find({ courseId })
    .populate("studentId", "firstName secondName image")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);
};

export const updateReview = (id, data) => Review.findByIdAndUpdate(id, data, { new: true, runValidators: true });
export const deleteReview = (id) => Review.findByIdAndDelete(id);

export const getCourseRating = async (courseId) => {
  const oid = mongoose.Types.ObjectId.isValid(courseId) ? new mongoose.Types.ObjectId(courseId) : courseId;
  const result = await Review.aggregate([
    { $match: { courseId: oid } },
    { $group: { _id: "$courseId", averageRating: { $avg: "$rating" }, reviewsCount: { $sum: 1 } } }
  ]);
  return result[0] || { averageRating: 0, reviewsCount: 0 };
};
