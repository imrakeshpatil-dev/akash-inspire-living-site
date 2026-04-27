import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    name: { type: String },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String },
    role: {
      type: String,
      enum: ["superadmin", "admin", "editor", "viewer"],
      default: "viewer"
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active"
    },
    lastLoginAt: { type: Date }
  },
  { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model("User", userSchema);
