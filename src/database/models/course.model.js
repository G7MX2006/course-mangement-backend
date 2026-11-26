import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, minlength: 3 },
  description: { type: String, required: true, trim: true },
  image: { type: String, required: true },
  instructorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
  status: { type: String, enum: ["draft", "published", "archived"], default: "draft" }
}, { timestamps: true });

courseSchema.index({ instructorId: 1 });
courseSchema.index({ categoryId: 1 });
courseSchema.index({ status: 1 });

export default mongoose.model("Course", courseSchema);
