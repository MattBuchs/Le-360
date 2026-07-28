import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
	CalendarDays,
	Inbox,
	MessageSquare,
	UtensilsCrossed,
} from "lucide-react";
import Link from "next/link";

async function getStats() {
	try {
		const [
			unread,
			totalMessages,
			activeSchedule,
			activeItems,
			activeCategories,
		] = await Promise.all([
			prisma.contactMessage.count({ where: { isRead: false } }),
			prisma.contactMessage.count(),
			prisma.schedule.count({ where: { isActive: true } }),
			prisma.menuItem.count({ where: { isActive: true } }),
			prisma.menuCategory.count({ where: { isActive: true } }),
		]);
		return {
			unread,
			totalMessages,
			activeSchedule,
			activeItems,
			activeCategories,
		};
	} catch {
		return {
			unread: 0,
			totalMessages: 0,
			activeSchedule: 0,
			activeItems: 0,
			activeCategories: 0,
		};
	}
}

const cards = (s: Awaited<ReturnType<typeof getStats>>) => [
	{
		label: "Messages non lus",
		value: s.unread,
		sub: `${s.totalMessages} au total`,
		icon: Inbox,
		href: "/admin/messages",
		alert: s.unread > 0,
	},
	{
		label: "Jours actifs",
		value: s.activeSchedule,
		sub: "cette semaine",
		icon: CalendarDays,
		href: "/admin/planning",
	},
	{
		label: "Plats actifs",
		value: s.activeItems,
		sub: `${s.activeCategories} catégorie${s.activeCategories > 1 ? "s" : ""}`,
		icon: UtensilsCrossed,
		href: "/admin/menu",
	},
	{
		label: "Total messages",
		value: s.totalMessages,
		sub: `dont ${s.unread} non lu${s.unread > 1 ? "s" : ""}`,
		icon: MessageSquare,
		href: "/admin/messages",
	},
];

export default async function Dashboard() {
	const session = await auth();
	const stats = await getStats();

	return (
		<div className="p-8 max-w-5xl">
			{/* Header */}
			<div className="mb-10">
				<p className="text-forest/40 text-sm font-medium">Bonjour,</p>
				<h1 className="font-heading font-extrabold text-3xl text-forest mt-1">
					{session?.user?.name ?? "Admin"} 👋
				</h1>
				<p className="text-forest/45 text-sm mt-1">
					{new Date().toLocaleDateString("fr-FR", {
						weekday: "long",
						year: "numeric",
						month: "long",
						day: "numeric",
					})}
				</p>
			</div>

			{/* Stats grid */}
			<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-10">
				{cards(stats).map((c) => {
					const Icon = c.icon;
					return (
						<Link
							key={c.label}
							href={c.href}
							className="group bg-white rounded-2xl p-6 border border-black/5
                hover:shadow-lg hover:shadow-black/5 hover:-translate-y-0.5
                transition-all duration-200"
						>
							<div className="flex items-start justify-between mb-4">
								<div
									className={`w-10 h-10 rounded-xl flex items-center justify-center
                  ${c.alert ? "bg-gold/15" : "bg-sage/60"}`}
								>
									<Icon
										size={18}
										className={
											c.alert
												? "text-gold"
												: "text-forest/60"
										}
										strokeWidth={1.75}
									/>
								</div>
								{c.alert && (
									<span className="bg-gold text-forest text-[10px] font-bold px-2 py-0.5 rounded-full">
										Nouveau
									</span>
								)}
							</div>
							<p className="font-heading font-extrabold text-3xl text-forest">
								{c.value}
							</p>
							<p className="text-forest/45 text-xs mt-1 font-medium">
								{c.label}
							</p>
							<p className="text-forest/30 text-[11px] mt-0.5">
								{c.sub}
							</p>
						</Link>
					);
				})}
			</div>

			{/* Quick links */}
			<div className="bg-white rounded-2xl p-6 border border-black/5">
				<h2 className="font-heading font-bold text-forest text-base mb-4">
					Accès rapides
				</h2>
				<div className="flex flex-wrap gap-3">
					{[
						{ href: "/admin/planning", label: "Gérer le planning" },
						{ href: "/admin/messages", label: "Voir les messages" },
						{ href: "/admin/menu", label: "Modifier la carte" },
						{
							href: "/",
							label: "Voir le site public ↗",
							external: true,
						},
					].map((l) => (
						<Link
							key={l.href}
							href={l.href}
							target={l.external ? "_blank" : undefined}
							className="px-4 py-2 bg-sage/50 hover:bg-sage text-forest text-sm font-medium
                rounded-xl transition-colors duration-150"
						>
							{l.label}
						</Link>
					))}
				</div>
			</div>
		</div>
	);
}
