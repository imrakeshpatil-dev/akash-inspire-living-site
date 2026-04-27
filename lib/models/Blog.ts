import mongoose, { Schema } from "mongoose";

const blogSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    excerpt: { type: String, required: true },
    coverImage: { type: String, required: true },
    tags: [{ type: String }],
    content: { type: String, required: true }
  },
  { timestamps: true }
);

export const Blog = mongoose.models.Blog || mongoose.model("Blog", blogSchema);
