"use client";

import type { ContactMessage } from "@/lib/types";
import {
	Check,
	ChevronDown,
	ChevronUp,
	Circle,
	Clock,
	Mail,
	MailOpen,
	Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";

type Filter = "all" | "unread" | "read";

export default function MessagesPage() {
	const [messages, setMessages] = useState<ContactMessage[]>([]);
	const [loading, setLoading] = useState(true);
	const [filter, setFilter] = useState<Filter>("all");
	const [expanded, setExpanded] = useState<string | null>(null);
	const [toast, setToast] = useState("");

	const showToast = (msg: string) => {
		setToast(msg);
		setTimeout(() => setToast(""), 3000);
	};

	const load = async () => {
		setLoading(true);
		try {
			const res = await fetch("/api/admin/messages");
			const data = await res.json();
			setMessages(data);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		load();
	}, []);

	const markRead = async (msg: ContactMessage) => {
		const res = await fetch(`/api/admin/messages/${msg.id}`, {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ isRead: !msg.isRead }),
		});
		if (res.ok) {
			setMessages((prev) =>
				prev.map((m) =>
					m.id === msg.id ? { ...m, isRead: !m.isRead } : m,
				),
			);
		}
	};

	const deleteMsg = async (id: string) => {
		if (!confirm("Supprimer ce message définitivement ?")) return;
		await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
		setMessages((prev) => prev.filter((m) => m.id !== id));
		if (expanded === id) setExpanded(null);
		showToast("Message supprimé");
	};

	const filtered = messages.filter((m) =>
		filter === "all" ? true : filter === "unread" ? !m.isRead : m.isRead,
	);

	const unreadCount = messages.filter((m) => !m.isRead).length;

	const formatDate = (iso: string | Date) =>
		new Date(iso).toLocaleDateString("fr-FR", {
			day: "numeric",
			month: "short",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});

	return (
		<div className="p-8 max-w-4xl">
			{/* Header */}
			<div className="flex items-start justify-between mb-8">
				<div>
					<h1 className="font-heading font-extrabold text-3xl text-forest">
						Messages
					</h1>
					<p className="text-forest/45 text-sm mt-1">
						{unreadCount > 0
							? `${unreadCount} message${unreadCount > 1 ? "s" : ""} non lu${unreadCount > 1 ? "s" : ""}`
							: "Tous les messages sont lus"}
					</p>
				</div>
			</div>

			{/* Toast */}
			{toast && (
				<div
					className="fixed top-6 right-6 z-50 bg-forest text-white px-5 py-3 rounded-xl
          shadow-xl text-sm font-medium flex items-center gap-2"
				>
					<Check size={15} /> {toast}
				</div>
			)}

			{/* Filters */}
			<div className="flex gap-2 mb-6">
				{(
					[
						["all", "Tous", messages.length],
						["unread", "Non lus", unreadCount],
						["read", "Lus", messages.length - unreadCount],
					] as [Filter, string, number][]
				).map(([value, label, count]) => (
					<button
						key={value}
						onClick={() => setFilter(value)}
						className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
              transition-all duration-150 ${
					filter === value
						? "bg-forest text-white shadow-md"
						: "bg-white border border-black/8 text-forest/60 hover:text-forest"
				}`}
					>
						{label}
						<span
							className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full ${
								filter === value
									? "bg-white/20 text-white"
									: "bg-sage text-forest/60"
							}`}
						>
							{count}
						</span>
					</button>
				))}
			</div>

			{/* Messages list */}
			{loading ? (
				<div className="space-y-3">
					{Array.from({ length: 4 }).map((_, i) => (
						<div
							key={i}
							className="h-20 bg-white rounded-2xl animate-pulse"
						/>
					))}
				</div>
			) : filtered.length === 0 ? (
				<div className="bg-white rounded-2xl border border-black/5 p-12 text-center">
					<Mail
						size={36}
						className="text-forest/20 mx-auto mb-3"
						strokeWidth={1.25}
					/>
					<p className="text-forest/40 text-sm">
						Aucun message à afficher
					</p>
				</div>
			) : (
				<div className="space-y-3">
					{filtered.map((msg) => (
						<div
							key={msg.id}
							className={`bg-white rounded-2xl border transition-all duration-150 ${
								!msg.isRead
									? "border-gold/30"
									: "border-black/5"
							}`}
						>
							{/* Row */}
							<div className="flex items-center gap-4 px-5 py-4">
								{/* Unread dot */}
								<Circle
									size={8}
									className={`shrink-0 ${!msg.isRead ? "text-gold fill-gold" : "text-transparent"}`}
								/>

								{/* Info */}
								<div
									className="flex-1 min-w-0 cursor-pointer"
									onClick={() =>
										setExpanded(
											expanded === msg.id ? null : msg.id,
										)
									}
								>
									<div className="flex items-baseline gap-3">
										<p
											className={`font-medium text-sm ${!msg.isRead ? "text-forest" : "text-forest/65"}`}
										>
											{msg.name}
										</p>
										<p className="text-forest/35 text-xs truncate">
											{msg.email}
										</p>
									</div>
									<p
										className={`text-sm truncate mt-0.5 ${!msg.isRead ? "text-forest/70" : "text-forest/40"}`}
									>
										{msg.subject ? (
											<span className="font-medium">
												{msg.subject} ·{" "}
											</span>
										) : null}
										{msg.message.slice(0, 80)}
										{msg.message.length > 80 ? "…" : ""}
									</p>
								</div>

								{/* Date */}
								<div className="shrink-0 text-right">
									<p className="text-forest/35 text-xs flex items-center gap-1">
										<Clock size={10} />
										{formatDate(msg.createdAt)}
									</p>
								</div>

								{/* Actions */}
								<div className="flex items-center gap-1 shrink-0">
									<button
										onClick={() => markRead(msg)}
										className="p-2 rounded-lg text-forest/35 hover:text-forest
                      hover:bg-sage/50 transition-all"
										title={
											msg.isRead
												? "Marquer non lu"
												: "Marquer lu"
										}
									>
										{msg.isRead ? (
											<MailOpen size={15} />
										) : (
											<Mail size={15} />
										)}
									</button>
									<button
										onClick={() => deleteMsg(msg.id)}
										className="p-2 rounded-lg text-forest/30 hover:text-red-500
                      hover:bg-red-50 transition-all"
										title="Supprimer"
									>
										<Trash2 size={15} />
									</button>
									<button
										onClick={() =>
											setExpanded(
												expanded === msg.id
													? null
													: msg.id,
											)
										}
										className="p-2 rounded-lg text-forest/30 hover:text-forest hover:bg-sage/50 transition-all"
									>
										{expanded === msg.id ? (
											<ChevronUp size={15} />
										) : (
											<ChevronDown size={15} />
										)}
									</button>
								</div>
							</div>

							{/* Expanded message */}
							{expanded === msg.id && (
								<div className="px-5 pb-5 pt-1 border-t border-black/5">
									<div className="bg-beige rounded-xl p-4">
										<div className="flex gap-6 text-xs text-forest/45 mb-3">
											<span>
												De :{" "}
												<strong className="text-forest/70">
													{msg.name}
												</strong>
											</span>
											<span>
												Email :{" "}
												<a
													href={`mailto:${msg.email}`}
													className="text-gold hover:underline"
												>
													{msg.email}
												</a>
											</span>
											{msg.subject && (
												<span>
													Objet :{" "}
													<strong className="text-forest/70">
														{msg.subject}
													</strong>
												</span>
											)}
										</div>
										<p className="text-forest/75 text-sm leading-relaxed whitespace-pre-wrap">
											{msg.message}
										</p>
									</div>
									<a
										href={`mailto:${msg.email}?subject=Re: ${msg.subject ?? "Votre message - Le 360"}`}
										className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-forest text-white
                      text-xs font-bold rounded-xl hover:bg-forest-light transition-colors"
									>
										<Mail size={13} /> Répondre par email
									</a>
								</div>
							)}
						</div>
					))}
				</div>
			)}
		</div>
	);
}
