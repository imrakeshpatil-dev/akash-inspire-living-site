import mongoose, { Schema } from "mongoose";

const leadSchema = new Schema(
  {
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    service: {
      type: String,
      enum: ["construction", "interiors", "real-estate"],
      required: true
    },
    message: { type: String, required: true },
    budget: { type: String },
    location: { type: String },
    type: { type: String, enum: ["quote", "site-visit"], required: true },
    source: { type: String, default: "website" }
  },
  { timestamps: true }
);

export const Lead = mongoose.models.Lead || mongoose.model("Lead", leadSchema);
