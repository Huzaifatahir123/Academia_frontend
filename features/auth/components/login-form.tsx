
"use client";

import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoaderComponent } from "@/components/shared/loader";

import { loginFormSchema } from "../schemas/loginForm";
import type { loginFormData } from "../schemas/loginForm";
import { loginForm } from "../api";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "@/features/auth/api";
import { useAuthStore } from "@/features/auth/store/auth.store";
export function LoginForm() {
  const router = useRouter();
const setUser = useAuthStore((state) => state.setUser);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<loginFormData>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: loginFormData) {
    clearErrors("root.server");

try {
  await loginForm(data);

  const user = await getCurrentUser();

  setUser(user);

  switch (user.roleName) {
    case "ADMIN":
      router.replace("/admin/dashboard");
      break;

    case "TEACHER":
      router.replace("/teacher/dashboard");
      break;

    case "STUDENT":
      router.replace("/student/dashboard");
      break;

    default:
      setError("root.server", {
        type: "server",
        message: "Your account has an invalid role.",
      });
  }
} catch (error) {
  let message = "Something went wrong. Please try again.";

  if (axios.isAxiosError(error)) {
    message =
      error.response?.data?.error?.message ??
      "Unable to connect to the server. Please try again.";
  }

  setError("root.server", { type: "server", message });
}
  }

  return (
    <div className="w-full max-w-md">
      <div className="mb-8">
        <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <LockKeyhole className="size-6" />
        </div>

        <h2 className="text-2xl font-semibold tracking-tight">
          Welcome back
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Enter your credentials to access your account.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
        noValidate
      >
        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>

          <Input
            id="email"
            type="email"
            placeholder="you@school.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />

          {errors.email && (
            <p className="text-xs text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <span className="text-xs text-muted-foreground">
              Forgot password?
            </span>
          </div>

          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              className="pr-10"
              aria-invalid={!!errors.password}
              {...register("password")}
            />

            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>

          {errors.password && (
            <p className="text-xs text-destructive">
              {errors.password.message}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <input
            id="remember"
            type="checkbox"
            className="size-4 rounded border-input accent-primary"
          />
          <Label
            htmlFor="remember"
            className="cursor-pointer text-sm font-normal text-muted-foreground"
          >
            Remember me
          </Label>
        </div>

        {errors.root?.server && (
          <p role="alert" className="text-sm text-destructive">
            {errors.root.server.message}
          </p>
        )}

        <Button
          type="submit"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? <LoaderComponent /> : "Log in"}
        </Button>
      </form>

      <p className="mt-8 text-center text-xs text-muted-foreground">
        Secure access to your school administration portal.
      </p>
    </div>
  );
}
