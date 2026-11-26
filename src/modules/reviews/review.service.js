import {
  createReview, findReview, findCourseReviews, findReviewById, updateReview, deleteReview, getCourseRating
} from "./review.repository.js";
import { findEnrollment } from "../enrollments/enrollment.repository.js";
import { findCourseById } from "../courses/course.repository.js";

export const addReview = async (studentId, courseId, data) => {
  if (!courseId) throw new Error("courseId is required");
  const rating = Number(data.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw new Error("Rating must be an integer between 1 and 5");
  if (data.comment && data.comment.length > 1000) throw new Error("Comment cannot exceed 1000 characters");

  const course = await findCourseById(courseId);
  if (!course || course.status !== "published") throw new Error("Course not found");
  const enrollment = await findEnrollment(studentId, courseId);
  if (!enrollment || enrollment.status !== "completed") throw new Error("You can review a course after completing it");
  if (await findReview(studentId, courseId)) throw new Error("You have already reviewed this course");
  return createReview({ studentId, courseId, rating, comment: data.comment || "" });
};

export const getReviews = async (courseId, query = {}) => {
  const course = await findCourseById(courseId);
  if (!course) throw new Error("Course not found");
  // Hide reviews of draft courses from public
  if (course.status === "draft") throw new Error("Course not found");

  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));
  const [reviews, rating, total] = await Promise.all([
    findCourseReviews(courseId, { page, limit }),
    getCourseRating(courseId),
    findCourseReviews(courseId, { countOnly: true })
  ]);
  return {
    reviews,
    averageRating: rating.averageRating || 0,
    reviewsCount: rating.reviewsCount || 0,
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit) || 1
  };
};

export const editReview = async (reviewId, studentId, data) => {
  const review = await findReviewById(reviewId);
  if (!review) throw new Error("Review not found");
  if (String(review.studentId) !== String(studentId)) throw new Error("You can only edit your own review");
  const allowed = {};
  if (data.rating !== undefined) {
    const rating = Number(data.rating);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw new Error("Rating must be an integer between 1 and 5");
    allowed.rating = rating;
  }
  if (data.comment !== undefined) {
    if (data.comment.length > 1000) throw new Error("Comment cannot exceed 1000 characters");
    allowed.comment = data.comment;
  }
  return updateReview(reviewId, allowed);
};

export const removeReview = async (reviewId, user) => {
  const review = await findReviewById(reviewId);
  if (!review) throw new Error("Review not found");
  if (user.role !== "admin" && String(review.studentId) !== String(user._id)) {
    throw new Error("You can only delete your own review");
  }
  return deleteReview(reviewId);
};
