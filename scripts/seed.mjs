import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Set MONGODB_URI before running seed script.");
  process.exit(1);
}

const propertySchema = new mongoose.Schema({}, { strict: false });
const projectSchema = new mongoose.Schema({}, { strict: false });
const blogSchema = new mongoose.Schema({}, { strict: false });

const Property = mongoose.models.Property || mongoose.model("Property", propertySchema);
const Project = mongoose.models.Project || mongoose.model("Project", projectSchema);
const Blog = mongoose.models.Blog || mongoose.model("Blog", blogSchema);

const properties = [
  {
    title: "Premium Villa Plot - Ring Road",
    location: "Kalaburagi Ring Road",
    type: "plot",
    price: 4200000,
    areaSqft: 2400,
    description: "Premium plot in gated layout.",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"],
    status: "available"
  }
];

const projects = [
  {
    title: "Lakshmi Residency - 12 Unit Apartment",
    category: "construction",
    location: "Sedam Road, Kalaburagi",
    problem: "Tight timeline and cost target.",
    solution: "Milestone execution planning.",
    outcome: "Delivered ahead of schedule.",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=80"
  }
];

const blogs = [
  {
    slug: "construction-cost-in-kalaburagi-2026",
    title: "Construction Cost in Kalaburagi (2026): Complete Guide",
    excerpt: "Understand per-sqft ranges and hidden expenses.",
    coverImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
    tags: ["Construction", "Kalaburagi"],
    content: "Construction cost depends on structure, finishes, and delivery model."
  }
];

await mongoose.connect(uri);
await Promise.all([Property.deleteMany({}), Project.deleteMany({}), Blog.deleteMany({})]);
await Promise.all([Property.insertMany(properties), Project.insertMany(projects), Blog.insertMany(blogs)]);

console.log("Seed complete");
await mongoose.disconnect();
