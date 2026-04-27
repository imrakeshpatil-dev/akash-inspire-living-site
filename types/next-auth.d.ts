import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      role: "superadmin" | "admin" | "editor" | "viewer";
    } & DefaultSession["user"];
  }

  interface User {
    role?: "superadmin" | "admin" | "editor" | "viewer";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: "superadmin" | "admin" | "editor" | "viewer";
  }
}
