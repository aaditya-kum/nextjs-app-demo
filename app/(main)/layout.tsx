import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import ThemeToggle from "@/components/theme/ThemeToggle";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { getSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";


type MainLayoutProps = { children: ReactNode };

export default async function MainLayout({
  children,
}: MainLayoutProps) {
  const session = await getSession();
  if (!session) redirect("/login");

  await connectDB();
  const user = await User.findById(session.userId)
    .select("name email -_id")
    .lean();
  if (!user) redirect("/api/auth/clear");

  return (
    <SidebarProvider>
      <AdminSidebar user={user} />
      <SidebarInset>
        <div className="flex h-14 items-center justify-between border-b px-4">
          <SidebarTrigger />
          <ThemeToggle />
        </div>
        <main className="mx-auto w-full max-w-6xl px-6 py-10">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
