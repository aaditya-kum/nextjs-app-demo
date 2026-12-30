import { redirect } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export default async function ProfilePage() {
  const session = await getSession();
  if (!session) redirect("/login");

  await connectDB();
  const user = await User.findById(session.userId).select("email").lean();
  if (!user) redirect("/api/auth/clear");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Profile</h1>
        <p className="mt-2 text-muted-foreground">
          View your account information.
        </p>
      </div>
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>Account details</CardTitle>
          <CardDescription>Your registered account email.</CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="space-y-2">
            <dt className="text-sm text-muted-foreground">Email</dt>
            <dd className="font-medium">{user.email}</dd>
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
