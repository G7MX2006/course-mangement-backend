import Lesson from "../../database/models/lesson.model.js";
import Enrollment from "../../database/models/enrollment.model.js";

export const createLesson = (data) => Lesson.create(data);
export const findLessonById = (id) => Lesson.findById(id);
export const findLessonsByCourse = (courseId) => Lesson.find({ courseId }).sort({ order: 1 });
export const findLessonByOrder = (courseId, order) => Lesson.findOne({ courseId, order });
export const findPreviousLesson = (courseId, order) =>
  Lesson.findOne({ courseId, order: { $lt: order } }).sort({ order: -1 });
export const countLessonsByCourse = (courseId) => Lesson.countDocuments({ courseId });
export const updateLesson = (id, data) => Lesson.findByIdAndUpdate(id, data, { new: true, runValidators: true });
export const deleteLesson = (id) => Lesson.findByIdAndDelete(id);
export const pullLessonFromEnrollments = (lessonId) =>
  Enrollment.updateMany(
    { completedLessons: lessonId },
    { $pull: { completedLessons: lessonId }, $set: { status: "active" } }
  );
