import {
  createCourse, findAllCourses, findCourseById, findInstructorCourses,
  findCategoryById, hasRelatedData, updateCourse, archiveCourse, deleteCourse,
  countLessonsByCourse, getCourseStats
} from "./course.repository.js";

export const addCourse = async (data, instructorId) => {
  if (!data.title || !data.description || !data.image || !data.categoryId) {
    throw new Error("Title, description, image and categoryId are required");
  }
  if (!(await findCategoryById(data.categoryId))) throw new Error("Category not found");
  return createCourse({
    title: data.title, description: data.description, image: data.image,
    categoryId: data.categoryId, instructorId
  });
};

export const getCourses = async (query = {}) => {
  return findAllCourses(query);
};

export const getCourse = async (id, options = {}) => {
  const course = await findCourseById(id);
  if (!course) throw new Error("Course not found");
  if (course.status !== "published" && !options.allowArchived) {
    throw new Error("Course not found");
  }
  const stats = await getCourseStats(id);
  return { ...course.toObject(), ...stats };
};

export const getMyCourses = (instructorId) => findInstructorCourses(instructorId);

export const editCourse = async (id, data, instructorId) => {
  const course = await findCourseById(id);
  if (!course) throw new Error("Course not found");
  if (String(course.instructorId) !== String(instructorId)) throw new Error("You are not allowed to edit this course");
  if (data.categoryId && !(await findCategoryById(data.categoryId))) throw new Error("Category not found");
  const allowed = {};
  for (const key of ["title", "description", "image", "categoryId"]) {
    if (data[key] !== undefined) allowed[key] = data[key];
  }
  return updateCourse(id, allowed);
};

export const removeCourse = async (id, instructorId) => {
  const course = await findCourseById(id);
  if (!course) throw new Error("Course not found");
  if (String(course.instructorId) !== String(instructorId)) throw new Error("You are not allowed to delete this course");
  if (await hasRelatedData(id)) return { action: "archived", course: await archiveCourse(id) };
  await deleteCourse(id);
  return { action: "deleted" };
};

export const changeCourseStatus = async (id, status, instructorId) => {
  const course = await findCourseById(id);
  if (!course) throw new Error("Course not found");
  if (String(course.instructorId) !== String(instructorId)) throw new Error("You are not allowed to update this course");
  if (!["draft", "published"].includes(status)) throw new Error("Status must be draft or published");

  if (status === "published") {
    const lessons = await countLessonsByCourse(id);
    if (lessons === 0) throw new Error("Cannot publish a course without lessons");
  }

  return updateCourse(id, { status });
};
