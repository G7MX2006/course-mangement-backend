import {
  createLesson, findLessonById, findLessonsByCourse, findLessonByOrder,
  findPreviousLesson, countLessonsByCourse, updateLesson, deleteLesson,
  pullLessonFromEnrollments
} from "./lesson.repository.js";
import { findCourseById } from "../courses/course.repository.js";
import { findEnrollment, addCompletedLesson, markEnrollmentCompleted } from "../enrollments/enrollment.repository.js";
import { extractYouTubeVideoId } from "./youtube.js";

const isOwner = (course, userId) => String(course.instructorId) === String(userId);

const stripLockedFields = (lessonObj) => {
  const { videoUrl, videoId, content, embedUrl, ...safe } = lessonObj;
  return safe;
};

const getCourseAndEnrollment = async (courseId, user) => {
  const course = await findCourseById(courseId);
  if (!course) throw new Error("Course not found");

  if (user.role === "instructor") {
    if (!isOwner(course, user._id)) throw new Error("Access denied");
    return { course, enrollment: null };
  }

  if (user.role !== "student") throw new Error("Course is not available");

  // Students with enrollment can access published or archived courses
  if (!["published", "archived"].includes(course.status)) {
    throw new Error("Course is not available");
  }

  const enrollment = await findEnrollment(user._id, courseId);
  if (!enrollment || !["active", "completed"].includes(enrollment.status)) {
    throw new Error("You are not enrolled in this course");
  }
  return { course, enrollment };
};

export const addLesson = async (data, instructorId) => {
  const course = await findCourseById(data.courseId);
  if (!course) throw new Error("Course not found");
  if (!isOwner(course, instructorId)) throw new Error("You are not the owner of this course");
  if (await findLessonByOrder(data.courseId, data.order)) throw new Error("This lesson order already exists");
  const videoId = extractYouTubeVideoId(data.videoUrl);
  return createLesson({
    title: data.title, content: data.content, videoUrl: data.videoUrl, videoId,
    courseId: data.courseId, order: data.order, duration: data.duration
  });
};

export const getCourseLessons = async (courseId, user) => {
  const { enrollment } = await getCourseAndEnrollment(courseId, user);
  const lessons = await findLessonsByCourse(courseId);

  if (user.role === "instructor") {
    return lessons.map((lesson) => ({
      ...lesson.toObject(),
      embedUrl: `https://www.youtube.com/embed/${lesson.videoId}`,
      isLocked: false,
      isCompleted: false
    }));
  }

  const completed = new Set(enrollment.completedLessons.map(String));
  return lessons.map((lesson, index) => {
    const isCompleted = completed.has(String(lesson._id));
    // Lock if any previous lesson (by sorted order) is not completed
    const isLocked = index > 0 && !completed.has(String(lessons[index - 1]._id));
    const base = {
      ...lesson.toObject(),
      isCompleted,
      isLocked
    };
    if (isLocked) {
      return stripLockedFields(base);
    }
    return {
      ...base,
      embedUrl: `https://www.youtube.com/embed/${lesson.videoId}`
    };
  });
};

export const getLesson = async (id, user) => {
  const lesson = await findLessonById(id);
  if (!lesson) throw new Error("Lesson not found");
  const { enrollment } = await getCourseAndEnrollment(lesson.courseId, user);

  if (user.role === "student") {
    const lessons = await findLessonsByCourse(lesson.courseId);
    const index = lessons.findIndex((item) => String(item._id) === String(id));
    if (index > 0 && !enrollment.completedLessons.some((doneId) => String(doneId) === String(lessons[index - 1]._id))) {
      throw new Error("Complete the previous lesson first");
    }
  }

  return {
    ...lesson.toObject(),
    embedUrl: `https://www.youtube.com/embed/${lesson.videoId}`
  };
};

export const completeLesson = async (lessonId, student) => {
  const lesson = await findLessonById(lessonId);
  if (!lesson) throw new Error("Lesson not found");
  const course = await findCourseById(lesson.courseId);
  if (!course || !["published", "archived"].includes(course.status)) {
    throw new Error("Course is not available");
  }

  const enrollment = await findEnrollment(student._id, lesson.courseId);
  if (!enrollment || !["active", "completed"].includes(enrollment.status)) {
    throw new Error("Active enrollment required");
  }

  if (enrollment.completedLessons.some((id) => String(id) === String(lesson._id))) {
    return { message: "Lesson already completed", enrollment };
  }

  const previous = await findPreviousLesson(lesson.courseId, lesson.order);
  if (previous && !enrollment.completedLessons.some((id) => String(id) === String(previous._id))) {
    throw new Error("Complete the previous lesson first");
  }

  const updated = await addCompletedLesson(enrollment._id, lesson._id);
  const totalLessons = await countLessonsByCourse(lesson.courseId);
  const completedCount = updated.completedLessons.length;
  if (totalLessons > 0 && completedCount >= totalLessons) {
    const completedEnrollment = await markEnrollmentCompleted(updated._id);
    return { message: "Course completed successfully", enrollment: completedEnrollment };
  }

  return { message: "Lesson completed successfully", enrollment: updated };
};

export const editLesson = async (id, data, instructorId) => {
  const lesson = await findLessonById(id);
  if (!lesson) throw new Error("Lesson not found");
  const course = await findCourseById(lesson.courseId);
  if (!course || !isOwner(course, instructorId)) throw new Error("Access denied");

  const allowed = {};
  for (const key of ["title", "content", "duration"]) {
    if (data[key] !== undefined) allowed[key] = data[key];
  }
  if (data.videoUrl !== undefined) {
    allowed.videoUrl = data.videoUrl;
    allowed.videoId = extractYouTubeVideoId(data.videoUrl);
  }
  if (data.order !== undefined) {
    const existing = await findLessonByOrder(lesson.courseId, data.order);
    if (existing && String(existing._id) !== String(id)) throw new Error("This lesson order already exists");
    allowed.order = data.order;
  }
  return updateLesson(id, allowed);
};

export const removeLesson = async (id, instructorId) => {
  const lesson = await findLessonById(id);
  if (!lesson) throw new Error("Lesson not found");
  const course = await findCourseById(lesson.courseId);
  if (!course || !isOwner(course, instructorId)) throw new Error("Access denied");
  await pullLessonFromEnrollments(id);
  return deleteLesson(id);
};
