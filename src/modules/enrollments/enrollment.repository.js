import Enrollment from "../../database/models/enrollment.model.js";

export const createEnrollment = (data) => Enrollment.create(data);
export const findEnrollment = (studentId, courseId) => Enrollment.findOne({ studentId, courseId });
export const findStudentEnrollments = (studentId) =>
  Enrollment.find({ studentId, status: { $ne: "cancelled" } }).populate("courseId").sort({ enrolledAt: -1 });
export const findEnrollmentByCourse = (studentId, courseId) =>
  Enrollment.findOne({ studentId, courseId }).populate("courseId");
export const addCompletedLesson = (enrollmentId, lessonId) => Enrollment.findByIdAndUpdate(
  enrollmentId, { $addToSet: { completedLessons: lessonId } }, { new: true }
);
export const markEnrollmentCompleted = (enrollmentId) =>
  Enrollment.findByIdAndUpdate(enrollmentId, { status: "completed" }, { new: true });
export const updateEnrollmentStatus = (id, status) =>
  Enrollment.findByIdAndUpdate(id, { status }, { new: true });
