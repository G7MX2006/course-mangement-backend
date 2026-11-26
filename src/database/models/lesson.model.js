import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, minlength: 3 },
  content: { type: String, required: true, trim: true },
  videoUrl: { type: String, required: true },
  videoId: { type: String, required: true, match: /^[a-zA-Z0-9_-]{11}$/ },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
  order: { type: Number, required: true, min: 1 },
  duration: { type: Number, min: 0, default: 0 }
}, { timestamps: true });

lessonSchema.index({ courseId: 1, order: 1 }, { unique: true });

export default mongoose.model("Lesson", lessonSchema);
