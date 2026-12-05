
import { NextRequest, NextResponse } from "next/server";

const SESSION_COOKIE_NAME = "school_session";

const roleDashboard: Record<string, string> = {
  ADMIN: "/admin/dashboard",
  TEACHER: "/teacher/dashboard",
  STUDENT: "/student/dashboard",
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME);

  const isLoginRoute = pathname === "/login";

  const requestedRole = pathname.startsWith("/admin")
    ? "ADMIN"
    : pathname.startsWith("/teacher")
      ? "TEACHER"
      : pathname.startsWith("/student")
        ? "STUDENT"
        : null;

  // No session cookie: protect dashboard routes.
  if (!sessionCookie) {
    if (requestedRole) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
  }

  // Validate the session and retrieve the user's role.
  let user;

  try {
    const response = await fetch(
      `http://localhost:3000/api/v1/auth/me`,
      {
        method: "GET",
        headers: {
          cookie: request.headers.get("cookie") ?? "",
        },
        cache: "no-store",
      }
    );

    if (response.status === 401 || response.status === 403) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    if (!response.ok) {
      return NextResponse.json(
        { message: "Unable to verify your session." },
        { status: 503 }
      );
    }

    const data = await response.json();
    user = data.user;
  } catch {
    return NextResponse.json(
      { message: "Authentication service is unavailable." },
      { status: 503 }
    );
  }

  const dashboard = roleDashboard[user?.roleName];

  if (!dashboard) {
    return NextResponse.json(
      { message: "Invalid user role." },
      { status: 403 }
    );
  }

  // Redirect authenticated users away from login.
  if (isLoginRoute) {
    return NextResponse.redirect(new URL(dashboard, request.url));
  }

  // Prevent access to another role's dashboard.
  if (requestedRole && requestedRole !== user.roleName) {
    return NextResponse.redirect(new URL(dashboard, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/teacher/:path*",
    "/student/:path*",
    "/login",
  ],
};
