import { Suspense } from "react";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/auth/LogoutButton";
import { getSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

async function Content() {
  const session = await getSession();
  if (!session) redirect("/login");

  await connectDB();
  const user = await User.findById(session.userId).select("email").lean();
  if (!user) redirect("/login");

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-gray-600">{user.email}</p>
        </div>
        <LogoutButton />
      </header>

      <section className="mt-8 rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
        <h2 className="text-lg font-semibold">No posts yet</h2>
        <p className="mt-2 text-sm text-gray-600">Your posts will show here.</p>
      </section>
    </>
  );
}

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <Suspense fallback={<p>Loading...</p>}>
          <Content />
        </Suspense>
      </div>
    </main>
  );
}
