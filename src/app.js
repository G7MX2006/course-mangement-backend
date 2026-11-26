import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import connectDB from "./config/connectDB.js";
import mongoose from "mongoose";

let mongooseConnection;
import authRoutes from "./modules/auth/auth.routes.js";
import categoryRoutes from "./modules/categories/category.routes.js";
import courseRoutes from "./modules/courses/course.routes.js";
import enrollmentRoutes from "./modules/enrollments/enrollment.routes.js";
import lessonRoutes from "./modules/lessons/lesson.routes.js";
import reviewRoutes from "./modules/reviews/review.routes.js";
import userRoutes from "./modules/users/user.routes.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

// Connect to database
app.use(async (req, res, next) => {
  try {
    if (mongooseConnection) {
      await mongooseConnection;
    } else {
      mongooseConnection = connectDB();
      await mongooseConnection;
    }
    next();
  } catch (error) {
    mongooseConnection = null;
    next(error);
  }
});

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Course Management API is running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/lessons", lessonRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/users", userRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use(errorHandler);

export default app;
