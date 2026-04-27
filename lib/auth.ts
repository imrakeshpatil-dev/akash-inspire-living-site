import bcrypt from "bcryptjs";
import { type NextRequest } from "next/server";
import type { AuthOptions } from "next-auth";
import { getToken } from "next-auth/jwt";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/User";
import type { AuthUser, UserRole } from "@/lib/types";

const AUTH_SECRET_VALUE =
  process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET || "dev-local-auth-secret-change-me";

const rolePriority: Record<UserRole, number> = {
  viewer: 1,
  editor: 2,
  admin: 3,
  superadmin: 4
};

function parseEmails(csv?: string) {
  if (!csv) return [];
  return csv
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
}

function normalizeRole(input?: string): UserRole {
  if (input === "superadmin" || input === "admin" || input === "editor" || input === "viewer") {
    return input;
  }
  return "viewer";
}

function mappedRoleFromEmail(email: string): UserRole | null {
  const normalizedEmail = email.toLowerCase();

  if (parseEmails(process.env.AUTH_SUPERADMIN_EMAILS).includes(normalizedEmail)) return "superadmin";
  if (parseEmails(process.env.AUTH_ADMIN_EMAILS).includes(normalizedEmail)) return "admin";
  if (parseEmails(process.env.AUTH_EDITOR_EMAILS).includes(normalizedEmail)) return "editor";
  if (parseEmails(process.env.AUTH_VIEWER_EMAILS).includes(normalizedEmail)) return "viewer";

  return null;
}

async function findDbUser(email: string) {
  const conn = await connectDB();
  if (!conn) return null;
  const raw = await User.findOne({ email: email.toLowerCase(), status: "active" }).lean();
  if (!raw) return null;

  return JSON.parse(JSON.stringify(raw)) as {
    _id: string;
    email: string;
    name?: string;
    role?: string;
    passwordHash?: string;
  };
}

async function upsertSocialUser(email: string, name: string | undefined, role: UserRole) {
  const conn = await connectDB();
  if (!conn) return;

  await User.findOneAndUpdate(
    { email: email.toLowerCase() },
    {
      $set: {
        email: email.toLowerCase(),
        name,
        role,
        status: "active",
        lastLoginAt: new Date()
      }
    },
    { upsert: true, new: true }
  );
}

export const authOptions: AuthOptions = {
  session: {
    strategy: "jwt"
  },
  secret: AUTH_SECRET_VALUE,
  pages: {
    signIn: "/login",
    error: "/login"
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        const email = credentials?.email?.toLowerCase().trim();
        const password = credentials?.password || "";

        if (!email || !password) return null;

        const dbUser = await findDbUser(email);
        if (dbUser?.passwordHash && (await bcrypt.compare(password, dbUser.passwordHash))) {
          await User.updateOne({ _id: dbUser._id }, { $set: { lastLoginAt: new Date() } });
          return {
            id: String(dbUser._id),
            name: dbUser.name,
            email: dbUser.email,
            role: normalizeRole(dbUser.role)
          };
        }

        const fallbackEmail = process.env.AUTH_ADMIN_EMAIL?.toLowerCase().trim();
        const fallbackPassword = process.env.AUTH_ADMIN_PASSWORD;
        if (fallbackEmail && fallbackPassword && email === fallbackEmail && password === fallbackPassword) {
          return {
            id: "env-admin",
            name: "Admin",
            email,
            role: "admin"
          };
        }

        const mappedRole = mappedRoleFromEmail(email);
        const sharedPassword = process.env.AUTH_SHARED_PASSWORD;
        if (mappedRole && sharedPassword && password === sharedPassword) {
          return {
            id: `shared-${email}`,
            name: email,
            email,
            role: mappedRole
          };
        }

        return null;
      }
    }),
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? [
          GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET
          })
        ]
      : [])
  ],
  callbacks: {
    async signIn({ user, account }) {
      const email = user.email?.toLowerCase();
      if (!email) return false;

      if (account?.provider !== "google") {
        return true;
      }

      const dbUser = await findDbUser(email);
      const mappedRole = mappedRoleFromEmail(email);
      const role = dbUser ? normalizeRole(dbUser.role) : mappedRole;

      if (!role) {
        return false;
      }

      user.role = role;
      await upsertSocialUser(email, user.name || undefined, role);
      return true;
    },
    async jwt({ token, user }) {
      if (user?.role) {
        token.role = user.role;
        return token;
      }

      if (!token.role && token.email) {
        const dbUser = await findDbUser(token.email);
        token.role = dbUser ? normalizeRole(dbUser.role) : mappedRoleFromEmail(token.email) || "viewer";
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user && token.email) {
        session.user.email = token.email;
        session.user.name = token.name;
        session.user.role = normalizeRole(String(token.role || "viewer"));
      }

      return session;
    }
  }
};

export async function getRequestAuthUser(request: NextRequest): Promise<AuthUser | null> {
  const token = await getToken({
    req: request,
    secret: AUTH_SECRET_VALUE
  });

  if (!token?.email) return null;

  return {
    id: token.sub,
    email: token.email,
    name: token.name || undefined,
    role: normalizeRole(String(token.role || "viewer"))
  };
}

export async function requireRoles(request: NextRequest, allowedRoles: UserRole[]) {
  const user = await getRequestAuthUser(request);
  if (!user) return null;

  const requiredLevel = Math.min(...allowedRoles.map((role) => rolePriority[role]));
  if (rolePriority[user.role] < requiredLevel) return null;

  return user;
}
