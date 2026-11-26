import mongoose from "mongoose";
import Course from "../../database/models/course.model.js";
import Category from "../../database/models/category.model.js";
import Lesson from "../../database/models/lesson.model.js";
import Enrollment from "../../database/models/enrollment.model.js";
import Review from "../../database/models/review.model.js";

export const createCourse = (data) => Course.create(data);

export const findAllCourses = async (query = {}) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(query.limit) || 12));
  const skip = (page - 1) * limit;

  const filter = { status: "published" };
  if (query.categoryId) filter.categoryId = query.categoryId;
  if (query.instructorId) filter.instructorId = query.instructorId;
  if (query.search) {
    filter.title = { $regex: query.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
  }

  const [courses, total] = await Promise.all([
    Course.find(filter)
      .populate("categoryId", "title")
      .populate("instructorId", "firstName secondName")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Course.countDocuments(filter)
  ]);

  return {
    courses,
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit) || 1
  };
};

export const findCourseById = (id) => Course.findById(id);
export const findInstructorCourses = (instructorId) =>
  Course.find({ instructorId }).populate("categoryId", "title").sort({ createdAt: -1 });
export const findCategoryById = (id) => Category.findById(id);
export const hasRelatedData = async (courseId) => Boolean(
  await Lesson.exists({ courseId }) || await Enrollment.exists({ courseId }) || await Review.exists({ courseId })
);
export const updateCourse = (id, data) => Course.findByIdAndUpdate(id, data, { new: true, runValidators: true });
export const archiveCourse = (id) => Course.findByIdAndUpdate(id, { status: "archived" }, { new: true });
export const deleteCourse = (id) => Course.findByIdAndDelete(id);
export const countLessonsByCourse = (courseId) => Lesson.countDocuments({ courseId });

export const getCourseStats = async (courseId) => {
  const oid = mongoose.Types.ObjectId.isValid(courseId) ? new mongoose.Types.ObjectId(courseId) : courseId;
  const [lessonsCount, studentsCount, ratingAgg] = await Promise.all([
    Lesson.countDocuments({ courseId }),
    Enrollment.countDocuments({ courseId, status: { $in: ["active", "completed"] } }),
    Review.aggregate([
      { $match: { courseId: oid } },
      { $group: { _id: "$courseId", averageRating: { $avg: "$rating" }, reviewsCount: { $sum: 1 } } }
    ])
  ]);
  const rating = ratingAgg[0] || { averageRating: 0, reviewsCount: 0 };
  return {
    lessonsCount,
    studentsCount,
    averageRating: rating.averageRating || 0,
    reviewsCount: rating.reviewsCount || 0
  };
};
