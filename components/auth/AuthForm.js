"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "@/components/ui/Button";

const email = z.string().trim().pipe(z.email("Enter a valid email"));

const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password"),
});

const registerSchema = z.object({
  email,
  password: z
    .string()
    .min(8, "Use at least 8 characters")
    .max(72, "Use at most 72 characters"),
});

export default function AuthForm({ mode }) {
  const isLogin = mode === "login";
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(isLogin ? loginSchema : registerSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values) {
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError("root", {
          message: data.error || "Something went wrong. Try again.",
        });
        return;
      }
      reset();
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("root", { message: "Network error. Check your connection." });
    }
  }

  const fields = [
    {
      name: "email",
      label: "Email",
      type: "email",
      autoComplete: "email",
      placeholder: "Enter your email",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      autoComplete: isLogin ? "current-password" : "new-password",
      placeholder: "Enter your password",
    },
  ];

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 text-gray-900">
      <div className="w-full max-w-sm rounded-xl bg-white p-8 shadow">
        <h1 className="mb-6 text-center text-2xl font-bold">
          {isLogin ? "Login" : "Create account"}
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-4"
        >
          {fields.map(({ name, label, ...props }) => (
            <div key={name}>
              <label htmlFor={name} className="block text-sm font-medium">
                {label}
              </label>
              <input
                id={name}
                {...register(name)}
                readOnly={isSubmitting}
                aria-invalid={Boolean(errors[name])}
                aria-describedby={errors[name] ? `${name}-error` : undefined}
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-600 focus:outline-2 focus:outline-indigo-200 aria-invalid:border-red-500"
                {...props}
              />
              {errors[name] && (
                <p id={`${name}-error`} className="mt-1 text-sm text-red-600">
                  {errors[name].message}
                </p>
              )}
            </div>
          ))}

          {errors.root && (
            <p role="alert" className="text-sm text-red-600">
              {errors.root.message}
            </p>
          )}

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Please wait..." : isLogin ? "Login" : "Register"}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          {isLogin ? "No account? " : "Already registered? "}
          <Link
            href={isLogin ? "/register" : "/login"}
            className="text-indigo-600 hover:underline"
          >
            {isLogin ? "Register" : "Login"}
          </Link>
        </p>
      </div>
    </main>
  );
}
