import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const uri = process.env.MONGODB_URI;
const email = (process.env.ADMIN_EMAIL || "").toLowerCase().trim();
const password = process.env.ADMIN_PASSWORD || "";
const role = process.env.ADMIN_ROLE || "admin";

if (!uri) {
  console.error("Set MONGODB_URI.");
  process.exit(1);
}

if (!email || !password) {
  console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD.");
  process.exit(1);
}

if (!["superadmin", "admin", "editor", "viewer"].includes(role)) {
  console.error("ADMIN_ROLE must be one of superadmin/admin/editor/viewer.");
  process.exit(1);
}

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true, lowercase: true },
    passwordHash: String,
    role: String,
    status: String,
    lastLoginAt: Date
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);

await mongoose.connect(uri);
const passwordHash = await bcrypt.hash(password, 10);

await User.findOneAndUpdate(
  { email },
  {
    $set: {
      email,
      passwordHash,
      role,
      status: "active"
    }
  },
  { upsert: true }
);

console.log(`Upserted ${role} user: ${email}`);
await mongoose.disconnect();
