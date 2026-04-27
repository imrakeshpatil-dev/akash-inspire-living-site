import mongoose, { Schema } from "mongoose";

const projectSchema = new Schema(
  {
    title: { type: String, required: true },
    category: { type: String, enum: ["construction", "interiors"], required: true },
    location: { type: String, required: true },
    problem: { type: String, required: true },
    solution: { type: String, required: true },
    outcome: { type: String, required: true },
    image: { type: String, required: true },
    gallery: [{ type: String }]
  },
  { timestamps: true }
);

export const Project = mongoose.models.Project || mongoose.model("Project", projectSchema);
