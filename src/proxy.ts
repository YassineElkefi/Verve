import { NextResponse, type NextRequest } from "next/server";

const protectedRoutes = [
  "/dashboard",
  "/courses",
  "/vocabulary",
  "/revision",
  "/progress",
  "/achievements",
  "/settings",
  "/conversations",
  "/verbs",
  "/grammar",
  "/listening",
  "/writing",
  "/placement-test"
];

function isProtectedRoute(pathname: string): boolean {
  return (
    protectedRoutes.includes(pathname) ||
    pathname.startsWith("/learn/")
  );
}

export function proxy(request: NextRequest) {
  if (
    isProtectedRoute(request.nextUrl.pathname) &&
    !request.cookies.has("verve-session")
  ) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set(
      "next",
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
    );
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
