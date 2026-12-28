"use client";

import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

export default function LogoutButton() {
  const router = useRouter();

  async function logout() {
    const res = await fetch("/api/auth/logout", { method: "POST" });
    if (!res.ok) return;
    router.push("/login");
    router.refresh();
  }

  return (
    <Button variant="secondary" onClick={logout}>
      Logout
    </Button>
  );
}
