"use client";

import {
	CalendarDays,
	Inbox,
	LayoutDashboard,
	LogOut,
	UtensilsCrossed,
} from "lucide-react";
import { signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
	{ href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
	{ href: "/admin/planning", label: "Planning", icon: CalendarDays },
	{ href: "/admin/messages", label: "Messages", icon: Inbox },
	{ href: "/admin/menu", label: "La Carte", icon: UtensilsCrossed },
];

export default function AdminSidebar({ unread = 0 }: { unread?: number }) {
	const pathname = usePathname();

	return (
		<aside className="fixed inset-y-0 left-0 w-60 bg-forest flex flex-col z-30 shadow-2xl shadow-black/20">
			{/* Logo */}
			<div className="flex items-center gap-3 px-6 py-6 border-b border-white/8">
				<div className="relative w-9 h-9 shrink-0">
					<Image
						src="/logo.png"
						alt="Le 360"
						fill
						className="object-contain brightness-0 invert"
					/>
				</div>
				<div>
					<p className="font-heading font-bold text-white text-sm leading-none">
						Le 360
					</p>
					<p className="text-white/35 text-[10px] tracking-wide mt-0.5">
						Administration
					</p>
				</div>
			</div>

			{/* Navigation */}
			<nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
				{links.map(({ href, label, icon: Icon }) => {
					const active = pathname.startsWith(href);
					return (
						<Link
							key={href}
							href={href}
							className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium
                transition-all duration-200 ${
					active
						? "bg-white/12 text-white"
						: "text-white/55 hover:text-white hover:bg-white/8"
				}`}
						>
							<Icon
								size={17}
								strokeWidth={active ? 2 : 1.75}
								className={active ? "text-gold" : ""}
							/>
							{label}
							{label === "Messages" && unread > 0 && (
								<span className="ml-auto bg-gold text-forest text-[10px] font-bold px-1.5 py-0.5 rounded-full">
									{unread > 99 ? "99+" : unread}
								</span>
							)}
						</Link>
					);
				})}
			</nav>

			{/* Logout */}
			<div className="px-3 pb-4 border-t border-white/8 pt-3">
				<button
					onClick={() => signOut({ callbackUrl: "/admin/login" })}
					className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium
            text-white/45 hover:text-white hover:bg-white/8 transition-all duration-200"
				>
					<LogOut size={17} strokeWidth={1.75} />
					Déconnexion
				</button>
			</div>
		</aside>
	);
}
