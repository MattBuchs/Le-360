/**
 * Next.js 16 Proxy (replaces Middleware)
 * Protects /admin and /api/admin routes via NextAuth session.
 */
import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
	const { pathname } = req.nextUrl;

	const isAdminUI = pathname.startsWith("/admin");
	const isAdminAPI = pathname.startsWith("/api/admin");
	const isLoginPath = pathname === "/admin/login";

	// Unauthenticated API → 401 JSON
	if (isAdminAPI && !req.auth) {
		return new NextResponse(JSON.stringify({ error: "Unauthorized" }), {
			status: 401,
			headers: { "Content-Type": "application/json" },
		});
	}

	// Unauthenticated UI → redirect to login
	if (isAdminUI && !isLoginPath && !req.auth) {
		return NextResponse.redirect(new URL("/admin/login", req.url));
	}

	// Authenticated visiting login → redirect to dashboard
	if (isLoginPath && req.auth) {
		return NextResponse.redirect(new URL("/admin/dashboard", req.url));
	}

	return NextResponse.next();
});

export const config = {
	matcher: ["/admin/:path*", "/api/admin/:path*"],
};
