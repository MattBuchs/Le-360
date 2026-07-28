import AdminSidebar from "@/components/admin/AdminSidebar";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { SessionProvider } from "next-auth/react";
import "../globals.css";

export const metadata = {
	title: "Admin — Le 360",
	robots: { index: false, follow: false },
};

async function getUnreadCount(): Promise<number> {
	try {
		return await prisma.contactMessage.count({ where: { isRead: false } });
	} catch {
		return 0;
	}
}

export default async function AdminLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const session = await auth();

	// Not authenticated: render children without sidebar.
	// The proxy (proxy.ts) already redirects unauthenticated users to /admin/login.
	// Redirecting here too would cause an infinite loop on /admin/login itself.
	if (!session) {
		return <SessionProvider>{children}</SessionProvider>;
	}

	const unread = await getUnreadCount();

	return (
		<SessionProvider>
			<div className="min-h-screen bg-beige/60 flex font-body">
				<AdminSidebar unread={unread} />
				<main className="flex-1 ml-60 min-h-screen overflow-y-auto">
					{children}
				</main>
			</div>
		</SessionProvider>
	);
}
