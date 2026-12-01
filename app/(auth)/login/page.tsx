
import { AuthIllustration } from "@/components/shared/auth-illustration";
import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <main className="grid min-h-svh lg:grid-cols-2">
      {/* Left: Illustration */}
      <AuthIllustration />

      {/* Right: Login form */}
      <section className="flex min-h-svh items-center justify-center bg-background px-6 py-12 md:px-12">
        <div className="w-full max-w-md">
          {/* Mobile branding */}
          <div className="mb-12 flex items-center gap-3 lg:hidden">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <span className="text-lg font-bold">S</span>
            </div>
            <span className="font-semibold tracking-tight">
              School Management
            </span>
          </div>

          <LoginForm />
        </div>
      </section>
    </main>
  );
}
