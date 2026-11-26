import {
  createEnrollment, findEnrollment, findStudentEnrollments, findEnrollmentByCourse,
  updateEnrollmentStatus
} from "./enrollment.repository.js";
import { findCourseById } from "../courses/course.repository.js";

export const enrollStudent = async (studentId, courseId) => {
  const course = await findCourseById(courseId);
  if (!course || course.status !== "published") throw new Error("Course not found or not available");

  const existing = await findEnrollment(studentId, courseId);
  if (existing) {
    if (existing.status === "cancelled") {
      return updateEnrollmentStatus(existing._id, "active");
    }
    throw new Error("You are already enrolled in this course");
  }
  return createEnrollment({ studentId, courseId });
};

export const getMyEnrollments = (studentId) => findStudentEnrollments(studentId);

export const getMyEnrollment = async (studentId, courseId) => {
  const enrollment = await findEnrollmentByCourse(studentId, courseId);
  if (!enrollment) throw new Error("You are not enrolled in this course");
  return enrollment;
};

export const cancelEnrollment = async (studentId, courseId) => {
  const enrollment = await findEnrollment(studentId, courseId);
  if (!enrollment) throw new Error("You are not enrolled in this course");
  if (enrollment.status === "cancelled") throw new Error("Enrollment is already cancelled");
  return updateEnrollmentStatus(enrollment._id, "cancelled");
};
