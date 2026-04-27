import mongoose, { Schema } from "mongoose";

const propertySchema = new Schema(
  {
    title: { type: String, required: true },
    location: { type: String, required: true },
    type: { type: String, enum: ["plot", "villa", "resale", "commercial"], required: true },
    price: { type: Number, required: true },
    areaSqft: { type: Number, required: true },
    bedrooms: Number,
    bathrooms: Number,
    description: { type: String, required: true },
    coverImage: { type: String, required: true },
    images: [{ type: String }],
    videoUrl: String,
    mapUrl: String,
    featured: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["available", "sold", "under-development"],
      default: "available"
    }
  },
  { timestamps: true }
);

export const Property = mongoose.models.Property || mongoose.model("Property", propertySchema);
