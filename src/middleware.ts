import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });
  const { pathname } = request.nextUrl;

  // If user is authenticated and tries to visit auth pages, redirect to home
  if (token && (pathname === "/sign-in" || pathname === "/sign-up")) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // If user is not authenticated and tries to visit protected pages (optional)
  // You can add protected routes like /dashboard here

  return NextResponse.next();
}

export const config = {
  matcher: ["/sign-in", "/sign-up"],
};
