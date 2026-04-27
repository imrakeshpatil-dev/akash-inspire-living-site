import { withAuth } from "next-auth/middleware";

export default withAuth({
  secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET || "dev-local-auth-secret-change-me",
  pages: {
    signIn: "/login"
  }
});

export const config = {
  matcher: ["/admin/:path*"]
};
