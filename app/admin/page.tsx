import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import type { Session } from "next-auth";
import AdminDashboard from "@/components/AdminDashboard";
import { authOptions } from "@/lib/auth";

export const metadata = {
  title: "Admin"
};

export default async function AdminPage() {
  const session = (await getServerSession(authOptions)) as Session | null;
  const role = session?.user?.role;

  if (!role || !["superadmin", "admin", "editor", "viewer"].includes(role)) {
    redirect("/login?callbackUrl=/admin");
  }

  return <AdminDashboard />;
}
