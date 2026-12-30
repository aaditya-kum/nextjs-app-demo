"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { loginSchema, registerSchema } from "@/lib/validations/auth";

export default function AuthForm({ mode }) {
  const isLogin = mode === "login";
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(isLogin ? loginSchema : registerSchema),
    defaultValues: {
      ...(isLogin ? {} : { name: "" }),
      email: "",
      password: "",
    },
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
    ...(!isLogin
      ? [
          {
            name: "name",
            label: "Name",
            type: "text",
            autoComplete: "name",
            placeholder: "Enter your name",
          },
        ]
      : []),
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
    <main className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-center text-2xl">
            {isLogin ? "Login" : "Create account"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-4"
          >
            {fields.map(({ name, label, ...props }) => {
              const describedBy = [
                errors[name] ? `${name}-error` : null,
                name === "password" && !isLogin ? "password-hint" : null,
              ]
                .filter(Boolean)
                .join(" ") || undefined;

              return (
                <div key={name}>
                  <label htmlFor={name} className="block text-sm font-medium">
                    {label}
                  </label>
                  {name === "password" ? (
                    <InputGroup className="mt-1">
                      <InputGroupInput
                        id={name}
                        {...register(name)}
                        readOnly={isSubmitting}
                        aria-invalid={Boolean(errors[name])}
                        aria-describedby={describedBy}
                        {...props}
                        type={showPassword ? "text" : "password"}
                      />
                      <InputGroupAddon align="inline-end">
                        <InputGroupButton
                          size="icon-xs"
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
                          aria-pressed={showPassword}
                          disabled={isSubmitting}
                          onClick={() =>
                            setShowPassword((visible) => !visible)
                          }
                        >
                          {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                        </InputGroupButton>
                      </InputGroupAddon>
                    </InputGroup>
                  ) : (
                    <Input
                      id={name}
                      {...register(name)}
                      readOnly={isSubmitting}
                      aria-invalid={Boolean(errors[name])}
                      aria-describedby={describedBy}
                      className="mt-1"
                      {...props}
                    />
                  )}
                  {name === "password" && !isLogin && (
                    <p
                      id="password-hint"
                      className="mt-1 text-xs text-muted-foreground"
                    >
                      Use at least 8 characters, including an uppercase
                      letter, a number, and a special character.
                    </p>
                  )}
                  {errors[name] && (
                    <p
                      id={`${name}-error`}
                      className="mt-1 text-sm text-destructive"
                    >
                      {errors[name].message}
                    </p>
                  )}
                </div>
              );
            })}

            {errors.root && (
              <p role="alert" className="text-sm text-destructive">
                {errors.root.message}
              </p>
            )}

            <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Please wait..." : isLogin ? "Login" : "Register"}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            {isLogin ? "No account? " : "Already registered? "}
            <Link
              href={isLogin ? "/register" : "/login"}
              className="text-primary hover:underline"
            >
              {isLogin ? "Register" : "Login"}
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
