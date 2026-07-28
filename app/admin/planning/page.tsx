"use client";

import type { ScheduleDay } from "@/lib/types";
import { DAY_LABELS } from "@/lib/types";
import {
	Check,
	Clock,
	MapPin,
	Pencil,
	Plus,
	Save,
	ToggleLeft,
	ToggleRight,
	Trash2,
	X,
} from "lucide-react";
import { useEffect, useState } from "react";

type Form = Omit<ScheduleDay, "id" | "createdAt" | "updatedAt">;

const emptyForm = (day: number): Form => ({
	dayOfWeek: day,
	city: "",
	locationName: "",
	address: "",
	lat: null,
	lng: null,
	openTime: "",
	closeTime: "",
	isActive: true,
	notes: "",
});

const inputClass =
	"w-full bg-beige border border-black/8 rounded-xl px-4 py-3 text-forest text-sm " +
	"placeholder:text-forest/30 focus:outline-none focus:ring-2 focus:ring-gold/40 " +
	"focus:border-gold/40 transition-all duration-150";

export default function PlanningPage() {
	const [schedule, setSchedule] = useState<ScheduleDay[]>([]);
	const [loading, setLoading] = useState(true);
	const [editing, setEditing] = useState<ScheduleDay | null>(null);
	const [form, setForm] = useState<Form>(emptyForm(0));
	const [saving, setSaving] = useState(false);
	const [toast, setToast] = useState("");

	const showToast = (msg: string) => {
		setToast(msg);
		setTimeout(() => setToast(""), 3000);
	};

	const load = async () => {
		setLoading(true);
		try {
			const res = await fetch("/api/admin/schedule");
			if (!res.ok) {
				const error = await res.json();
				throw new Error(
					error.details || error.error || "Failed to load schedule",
				);
			}
			const data = await res.json();
			setSchedule(Array.isArray(data) ? data : []);
		} catch (err) {
			const message = err instanceof Error ? err.message : String(err);
			console.error("Error loading schedule:", message);
			showToast(`Erreur: ${message}`);
			setSchedule([]);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		load();
	}, []);

	const openEdit = (day: ScheduleDay) => {
		setEditing(day);
		setForm({
			dayOfWeek: day.dayOfWeek,
			city: day.city ?? "",
			locationName: day.locationName ?? "",
			address: day.address ?? "",
			lat: day.lat,
			lng: day.lng,
			openTime: day.openTime ?? "",
			closeTime: day.closeTime ?? "",
			isActive: day.isActive,
			notes: day.notes ?? "",
		});
	};

	const closeEdit = () => {
		setEditing(null);
	};

	const toggleActive = async (day: ScheduleDay) => {
		const res = await fetch(`/api/admin/schedule/${day.id}`, {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ ...day, isActive: !day.isActive }),
		});
		if (res.ok) {
			setSchedule((prev) =>
				prev.map((d) =>
					d.id === day.id ? { ...d, isActive: !d.isActive } : d,
				),
			);
		}
	};

	const save = async () => {
		if (!editing) return;
		setSaving(true);
		try {
			const res = await fetch(`/api/admin/schedule/${editing.id}`, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(form),
			});
			if (!res.ok) throw new Error();
			await load();
			closeEdit();
			showToast("Planning mis à jour ✓");
		} catch {
			showToast("Erreur lors de la sauvegarde");
		} finally {
			setSaving(false);
		}
	};

	const deleteDay = async (day: ScheduleDay) => {
		if (!confirm(`Supprimer ${DAY_LABELS[day.dayOfWeek]} ?`)) return;
		await fetch(`/api/admin/schedule/${day.id}`, { method: "DELETE" });
		await load();
		showToast("Jour supprimé");
	};

	// All 7 days — ensure each day has an entry or can be added
	const allDays = Array.from({ length: 7 }, (_, i) => ({
		day: i,
		entry: schedule.find((s) => s.dayOfWeek === i) ?? null,
	}));

	const addDay = async (dayNum: number) => {
		const res = await fetch("/api/admin/schedule", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(emptyForm(dayNum)),
		});
		if (res.ok) {
			const newDay: ScheduleDay = await res.json();
			await load();
			openEdit(newDay);
		}
	};

	return (
		<div className="p-8 max-w-4xl">
			{/* Header */}
			<div className="mb-8">
				<h1 className="font-heading font-extrabold text-3xl text-forest">
					Planning Hebdomadaire
				</h1>
				<p className="text-forest/45 text-sm mt-1">
					Gérez les emplacements et horaires de votre food truck.
				</p>
			</div>

			{/* Toast */}
			{toast && (
				<div
					className="fixed top-6 right-6 z-50 bg-forest text-white px-5 py-3 rounded-xl
          shadow-xl text-sm font-medium flex items-center gap-2 animate-in"
				>
					<Check size={15} /> {toast}
				</div>
			)}

			{/* Day list */}
			{loading ? (
				<div className="space-y-3">
					{Array.from({ length: 5 }).map((_, i) => (
						<div
							key={i}
							className="h-20 bg-white rounded-2xl animate-pulse"
						/>
					))}
				</div>
			) : (
				<div className="space-y-3">
					{allDays.map(({ day, entry }) => (
						<div
							key={day}
							className="bg-white rounded-2xl border border-black/5 overflow-hidden"
						>
							{entry ? (
								<div className="flex items-center gap-4 px-5 py-4">
									{/* Day label */}
									<div className="w-24 shrink-0">
										<p className="font-heading font-bold text-forest">
											{DAY_LABELS[day]}
										</p>
									</div>

									{/* Toggle */}
									<button
										onClick={() => toggleActive(entry)}
										className="shrink-0 text-forest/40 hover:text-forest transition-colors"
										title={
											entry.isActive
												? "Désactiver"
												: "Activer"
										}
									>
										{entry.isActive ? (
											<ToggleRight
												size={28}
												className="text-gold"
											/>
										) : (
											<ToggleLeft size={28} />
										)}
									</button>

									{/* Info */}
									<div className="flex-1 min-w-0">
										{entry.city ? (
											<>
												<p className="font-medium text-forest text-sm">
													{entry.city}
													{entry.locationName && (
														<span className="text-forest/45 font-normal">
															{" "}
															·{" "}
															{entry.locationName}
														</span>
													)}
												</p>
												<div className="flex items-center gap-3 mt-0.5">
													{entry.openTime && (
														<span className="flex items-center gap-1 text-xs text-forest/40">
															<Clock size={11} />
															{entry.openTime.slice(
																0,
																5,
															)}{" "}
															–{" "}
															{entry.closeTime?.slice(
																0,
																5,
															) ?? "?"}
														</span>
													)}
													{entry.lat && entry.lng && (
														<span className="flex items-center gap-1 text-xs text-forest/40">
															<MapPin size={11} />
															{Number(
																entry.lat,
															).toFixed(4)}
															,{" "}
															{Number(
																entry.lng,
															).toFixed(4)}
														</span>
													)}
												</div>
											</>
										) : (
											<p className="text-forest/30 text-sm italic">
												Aucun emplacement configuré
											</p>
										)}
									</div>

									{/* Actions */}
									<div className="flex items-center gap-2 shrink-0">
										<button
											onClick={() => openEdit(entry)}
											className="p-2 rounded-lg text-forest/40 hover:text-forest
                        hover:bg-sage/50 transition-all"
											title="Modifier"
										>
											<Pencil size={15} />
										</button>
										<button
											onClick={() => deleteDay(entry)}
											className="p-2 rounded-lg text-forest/30 hover:text-red-500
                        hover:bg-red-50 transition-all"
											title="Supprimer"
										>
											<Trash2 size={15} />
										</button>
									</div>
								</div>
							) : (
								<div className="flex items-center gap-4 px-5 py-4">
									<div className="w-24 shrink-0">
										<p className="font-heading font-bold text-forest/35">
											{DAY_LABELS[day]}
										</p>
									</div>
									<p className="flex-1 text-forest/25 text-sm italic">
										Non configuré
									</p>
									<button
										onClick={() => addDay(day)}
										className="flex items-center gap-1.5 px-3 py-1.5 bg-sage/50
                      hover:bg-sage rounded-lg text-forest/60 hover:text-forest
                      text-xs font-medium transition-all"
									>
										<Plus size={13} /> Ajouter
									</button>
								</div>
							)}
						</div>
					))}
				</div>
			)}

			{/* Edit modal */}
			{editing && (
				<div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
					<div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-y-auto max-h-[90vh]">
						<div className="flex items-center justify-between px-6 py-5 border-b border-black/8">
							<h2 className="font-heading font-bold text-forest text-lg">
								{DAY_LABELS[editing.dayOfWeek]}
							</h2>
							<button
								onClick={closeEdit}
								className="p-1.5 rounded-lg text-forest/40 hover:text-forest hover:bg-sage/50"
							>
								<X size={18} />
							</button>
						</div>

						<div className="p-6 space-y-4">
							{/* Active toggle */}
							<div className="flex items-center justify-between py-1">
								<span className="text-forest text-sm font-medium">
									Jour actif
								</span>
								<button
									onClick={() =>
										setForm((f) => ({
											...f,
											isActive: !f.isActive,
										}))
									}
									className="text-forest/40 hover:text-forest transition-colors"
								>
									{form.isActive ? (
										<ToggleRight
											size={28}
											className="text-gold"
										/>
									) : (
										<ToggleLeft size={28} />
									)}
								</button>
							</div>

							{[
								{
									key: "city",
									label: "Ville",
									placeholder: "ex. Pontarlier",
								},
								{
									key: "locationName",
									label: "Nom du lieu",
									placeholder: "ex. Place des Déportés",
								},
							].map(({ key, label, placeholder }) => (
								<div key={key} className="space-y-1.5">
									<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
										{label}
									</label>
									<input
										type="text"
										value={
											((form as Record<string, unknown>)[
												key
											] as string) ?? ""
										}
										onChange={(e) =>
											setForm((f) => ({
												...f,
												[key]: e.target.value,
											}))
										}
										placeholder={placeholder}
										className={inputClass}
									/>
								</div>
							))}

							<div className="space-y-1.5">
								<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
									Adresse complète
								</label>
								<textarea
									value={form.address ?? ""}
									onChange={(e) =>
										setForm((f) => ({
											...f,
											address: e.target.value,
										}))
									}
									placeholder="ex. 25300 Pontarlier, France"
									rows={2}
									className={`${inputClass} resize-none`}
								/>
							</div>

							{/* GPS */}
							<div className="grid grid-cols-2 gap-3">
								{(["lat", "lng"] as const).map((k) => (
									<div key={k} className="space-y-1.5">
										<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
											{k === "lat"
												? "Latitude"
												: "Longitude"}
										</label>
										<input
											type="number"
											step="0.000001"
											value={form[k] ?? ""}
											onChange={(e) =>
												setForm((f) => ({
													...f,
													[k]: e.target.value
														? Number(e.target.value)
														: null,
												}))
											}
											placeholder={
												k === "lat" ? "46.905" : "6.328"
											}
											className={inputClass}
										/>
									</div>
								))}
							</div>

							{/* Times */}
							<div className="grid grid-cols-2 gap-3">
								{(
									[
										["openTime", "Ouverture"],
										["closeTime", "Fermeture"],
									] as const
								).map(([k, label]) => (
									<div key={k} className="space-y-1.5">
										<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
											{label}
										</label>
										<input
											type="time"
											value={form[k] ?? ""}
											onChange={(e) =>
												setForm((f) => ({
													...f,
													[k]: e.target.value,
												}))
											}
											className={inputClass}
										/>
									</div>
								))}
							</div>

							<div className="space-y-1.5">
								<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
									Notes (optionnel)
								</label>
								<textarea
									value={form.notes ?? ""}
									onChange={(e) =>
										setForm((f) => ({
											...f,
											notes: e.target.value,
										}))
									}
									placeholder="Informations complémentaires..."
									rows={2}
									className={`${inputClass} resize-none`}
								/>
							</div>
						</div>

						<div className="flex gap-3 px-6 pb-6">
							<button
								onClick={closeEdit}
								className="flex-1 py-3 border border-black/10 rounded-xl text-forest/60
                  text-sm font-medium hover:bg-beige transition-colors"
							>
								Annuler
							</button>
							<button
								onClick={save}
								disabled={saving}
								className="flex-1 flex items-center justify-center gap-2 py-3 bg-forest
                  text-white rounded-xl text-sm font-bold hover:bg-forest-light
                  transition-colors disabled:opacity-60"
							>
								{saving ? (
									<span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
								) : (
									<>
										<Save size={15} /> Enregistrer
									</>
								)}
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
