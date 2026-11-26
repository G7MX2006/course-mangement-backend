import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  title: { type: String, required: true, unique: true, trim: true, minlength: 3 },
  image: { type: String, default: null },
  adminId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export default mongoose.model("Category", categorySchema);
