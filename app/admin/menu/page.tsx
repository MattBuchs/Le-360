"use client";

import type { MenuCategory, MenuItem } from "@/lib/types";
import {
	Check,
	Pencil,
	Plus,
	Save,
	ToggleLeft,
	ToggleRight,
	Trash2,
	X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

// ── helpers ──────────────────────────────────────────────────────────────────

const inputClass =
	"w-full bg-beige border border-black/8 rounded-xl px-4 py-3 text-forest text-sm " +
	"placeholder:text-forest/30 focus:outline-none focus:ring-2 focus:ring-gold/40 " +
	"focus:border-gold/40 transition-all duration-150";

function genSlug(name: string) {
	return name
		.toLowerCase()
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/\s+/g, "-")
		.replace(/[^a-z0-9-]/g, "")
		.slice(0, 100);
}

// ── Category form ─────────────────────────────────────────────────────────────

type CatFormData = {
	name: string;
	emoji: string;
	slug: string;
	position: string;
	isActive: boolean;
};
const emptyCat = (): CatFormData => ({
	name: "",
	emoji: "",
	slug: "",
	position: "0",
	isActive: true,
});

function CategoryModal({
	initial,
	onSave,
	onClose,
}: {
	initial?: MenuCategory;
	onSave: (data: CatFormData) => Promise<void>;
	onClose: () => void;
}) {
	const [form, setForm] = useState<CatFormData>(
		initial
			? {
					name: initial.name,
					emoji: initial.emoji ?? "",
					slug: initial.slug,
					position: String(initial.position),
					isActive: initial.isActive,
				}
			: emptyCat(),
	);
	const [saving, setSaving] = useState(false);

	const set = (k: keyof CatFormData, v: string | boolean) =>
		setForm((f) => ({ ...f, [k]: v }));

	return (
		<div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
			<div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
				<div className="flex items-center justify-between px-6 py-5 border-b border-black/8">
					<h2 className="font-heading font-bold text-forest text-lg">
						{initial
							? "Modifier la catégorie"
							: "Nouvelle catégorie"}
					</h2>
					<button
						onClick={onClose}
						className="p-1.5 rounded-lg text-forest/40 hover:text-forest hover:bg-sage/50"
					>
						<X size={18} />
					</button>
				</div>
				<div className="p-6 space-y-4">
					<div className="grid grid-cols-4 gap-3">
						<div className="col-span-3 space-y-1.5">
							<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
								Nom
							</label>
							<input
								type="text"
								value={form.name}
								onChange={(e) => {
									set("name", e.target.value);
									if (!initial)
										set("slug", genSlug(e.target.value));
								}}
								placeholder="ex. Smash Burgers"
								className={inputClass}
							/>
						</div>
						<div className="space-y-1.5">
							<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
								Emoji
							</label>
							<input
								type="text"
								value={form.emoji}
								onChange={(e) => set("emoji", e.target.value)}
								placeholder="🍔"
								maxLength={4}
								className={inputClass}
							/>
						</div>
					</div>
					<div className="grid grid-cols-3 gap-3">
						<div className="col-span-2 space-y-1.5">
							<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
								Slug
							</label>
							<input
								type="text"
								value={form.slug}
								onChange={(e) => set("slug", e.target.value)}
								placeholder="smash-burgers"
								className={inputClass}
							/>
						</div>
						<div className="space-y-1.5">
							<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
								Ordre
							</label>
							<input
								type="number"
								value={form.position}
								onChange={(e) =>
									set("position", e.target.value)
								}
								min="0"
								className={inputClass}
							/>
						</div>
					</div>
					<div className="flex items-center justify-between py-1">
						<span className="text-forest text-sm font-medium">
							Catégorie active
						</span>
						<button
							onClick={() => set("isActive", !form.isActive)}
							className="text-forest/40 hover:text-forest"
						>
							{form.isActive ? (
								<ToggleRight size={28} className="text-gold" />
							) : (
								<ToggleLeft size={28} />
							)}
						</button>
					</div>
				</div>
				<div className="flex gap-3 px-6 pb-6">
					<button
						onClick={onClose}
						className="flex-1 py-3 border border-black/10 rounded-xl text-forest/60 text-sm font-medium hover:bg-beige"
					>
						Annuler
					</button>
					<button
						onClick={async () => {
							setSaving(true);
							await onSave(form);
							setSaving(false);
						}}
						disabled={saving || !form.name.trim()}
						className="flex-1 flex items-center justify-center gap-2 py-3 bg-forest text-white rounded-xl text-sm font-bold hover:bg-forest-light disabled:opacity-60"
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
	);
}

// ── Item form ─────────────────────────────────────────────────────────────────

type ItemFormData = {
	categoryId: string;
	name: string;
	description: string;
	price: string;
	imageUrl: string;
	badge: string;
	position: string;
	isActive: boolean;
};

function ItemModal({
	initial,
	categories,
	defaultCategoryId,
	onSave,
	onClose,
}: {
	initial?: MenuItem;
	categories: MenuCategory[];
	defaultCategoryId?: string;
	onSave: (data: ItemFormData) => Promise<void>;
	onClose: () => void;
}) {
	const [form, setForm] = useState<ItemFormData>(
		initial
			? {
					categoryId: initial.categoryId,
					name: initial.name,
					description: initial.description ?? "",
					price: initial.price,
					imageUrl: initial.imageUrl ?? "",
					badge: initial.badge ?? "",
					position: String(initial.position),
					isActive: initial.isActive,
				}
			: {
					categoryId: defaultCategoryId ?? categories[0]?.id ?? "",
					name: "",
					description: "",
					price: "",
					imageUrl: "",
					badge: "",
					position: "0",
					isActive: true,
				},
	);
	const [saving, setSaving] = useState(false);
	const set = (k: keyof ItemFormData, v: string | boolean) =>
		setForm((f) => ({ ...f, [k]: v }));

	const imageId = form.imageUrl?.includes("unsplash.com/")
		? form.imageUrl.split("/").pop()?.split("?")[0]
		: null;

	return (
		<div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
			<div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-y-auto max-h-[92vh]">
				<div className="flex items-center justify-between px-6 py-5 border-b border-black/8">
					<h2 className="font-heading font-bold text-forest text-lg">
						{initial ? "Modifier le plat" : "Nouveau plat"}
					</h2>
					<button
						onClick={onClose}
						className="p-1.5 rounded-lg text-forest/40 hover:text-forest hover:bg-sage/50"
					>
						<X size={18} />
					</button>
				</div>
				<div className="p-6 space-y-4">
					<div className="space-y-1.5">
						<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
							Catégorie
						</label>
						<select
							value={form.categoryId}
							onChange={(e) => set("categoryId", e.target.value)}
							className={inputClass}
						>
							{categories.map((c) => (
								<option key={c.id} value={c.id}>
									{c.emoji} {c.name}
								</option>
							))}
						</select>
					</div>
					<div className="space-y-1.5">
						<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
							Nom du plat
						</label>
						<input
							type="text"
							value={form.name}
							onChange={(e) => set("name", e.target.value)}
							placeholder="ex. Le Classic 360"
							className={inputClass}
						/>
					</div>
					<div className="space-y-1.5">
						<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
							Description
						</label>
						<textarea
							value={form.description}
							onChange={(e) => set("description", e.target.value)}
							placeholder="Ingrédients et description..."
							rows={3}
							className={`${inputClass} resize-none`}
						/>
					</div>
					<div className="grid grid-cols-3 gap-3">
						<div className="space-y-1.5">
							<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
								Prix
							</label>
							<input
								type="text"
								value={form.price}
								onChange={(e) => set("price", e.target.value)}
								placeholder="12,50€"
								className={inputClass}
							/>
						</div>
						<div className="space-y-1.5">
							<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
								Badge
							</label>
							<input
								type="text"
								value={form.badge}
								onChange={(e) => set("badge", e.target.value)}
								placeholder="Signature"
								className={inputClass}
							/>
						</div>
						<div className="space-y-1.5">
							<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
								Ordre
							</label>
							<input
								type="number"
								value={form.position}
								onChange={(e) =>
									set("position", e.target.value)
								}
								min="0"
								className={inputClass}
							/>
						</div>
					</div>
					<div className="space-y-1.5">
						<label className="text-forest/55 text-xs font-medium tracking-wide uppercase">
							URL de l'image
						</label>
						<input
							type="url"
							value={form.imageUrl}
							onChange={(e) => set("imageUrl", e.target.value)}
							placeholder="https://images.unsplash.com/photo-..."
							className={inputClass}
						/>
						{imageId && (
							<div className="relative w-full aspect-4/3 rounded-xl overflow-hidden mt-1">
								<Image
									src={`https://images.unsplash.com/${imageId}?w=400&q=60&auto=format`}
									alt="Aperçu"
									fill
									className="object-cover"
									sizes="400px"
								/>
							</div>
						)}
					</div>
					<div className="flex items-center justify-between py-1">
						<span className="text-forest text-sm font-medium">
							Plat actif
						</span>
						<button
							onClick={() => set("isActive", !form.isActive)}
							className="text-forest/40 hover:text-forest"
						>
							{form.isActive ? (
								<ToggleRight size={28} className="text-gold" />
							) : (
								<ToggleLeft size={28} />
							)}
						</button>
					</div>
				</div>
				<div className="flex gap-3 px-6 pb-6">
					<button
						onClick={onClose}
						className="flex-1 py-3 border border-black/10 rounded-xl text-forest/60 text-sm font-medium hover:bg-beige"
					>
						Annuler
					</button>
					<button
						onClick={async () => {
							setSaving(true);
							await onSave(form);
							setSaving(false);
						}}
						disabled={
							saving || !form.name.trim() || !form.price.trim()
						}
						className="flex-1 flex items-center justify-center gap-2 py-3 bg-forest text-white rounded-xl text-sm font-bold hover:bg-forest-light disabled:opacity-60"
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
	);
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function MenuPage() {
	const [categories, setCategories] = useState<MenuCategory[]>([]);
	const [items, setItems] = useState<MenuItem[]>([]);
	const [loading, setLoading] = useState(true);
	const [selectedCat, setSelectedCat] = useState<string | null>(null);
	const [catModal, setCatModal] = useState<{
		open: boolean;
		editing?: MenuCategory;
	}>({ open: false });
	const [itemModal, setItemModal] = useState<{
		open: boolean;
		editing?: MenuItem;
	}>({ open: false });
	const [toast, setToast] = useState("");

	const showToast = (msg: string) => {
		setToast(msg);
		setTimeout(() => setToast(""), 3000);
	};

	const loadAll = async () => {
		setLoading(true);
		try {
			const [catRes, itemRes] = await Promise.all([
				fetch("/api/admin/menu/categories"),
				fetch("/api/admin/menu/items"),
			]);
			const cats: MenuCategory[] = await catRes.json();
			const its: MenuItem[] = await itemRes.json();
			setCategories(cats);
			setItems(its);
			if (!selectedCat && cats.length) setSelectedCat(cats[0].id);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		loadAll();
	}, []);

	// Category CRUD
	const saveCat = async (data: CatFormData) => {
		const body = { ...data, position: Number(data.position) };
		const url = catModal.editing
			? `/api/admin/menu/categories/${catModal.editing.id}`
			: "/api/admin/menu/categories";
		const res = await fetch(url, {
			method: catModal.editing ? "PUT" : "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body),
		});
		if (res.ok) {
			await loadAll();
			setCatModal({ open: false });
			showToast(
				catModal.editing
					? "Catégorie mise à jour ✓"
					: "Catégorie créée ✓",
			);
		}
	};

	const deleteCat = async (id: string) => {
		if (!confirm("Supprimer cette catégorie et tous ses plats ?")) return;
		await fetch(`/api/admin/menu/categories/${id}`, { method: "DELETE" });
		await loadAll();
		if (selectedCat === id)
			setSelectedCat(categories.find((c) => c.id !== id)?.id ?? null);
		showToast("Catégorie supprimée");
	};

	const toggleCat = async (cat: MenuCategory) => {
		await fetch(`/api/admin/menu/categories/${cat.id}`, {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ ...cat, isActive: !cat.isActive }),
		});
		setCategories((prev) =>
			prev.map((c) =>
				c.id === cat.id ? { ...c, isActive: !c.isActive } : c,
			),
		);
	};

	// Item CRUD
	const saveItem = async (data: ItemFormData) => {
		const body = { ...data, position: Number(data.position) };
		const url = itemModal.editing
			? `/api/admin/menu/items/${itemModal.editing.id}`
			: "/api/admin/menu/items";
		const res = await fetch(url, {
			method: itemModal.editing ? "PUT" : "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body),
		});
		if (res.ok) {
			await loadAll();
			setItemModal({ open: false });
			showToast(itemModal.editing ? "Plat mis à jour ✓" : "Plat créé ✓");
		}
	};

	const deleteItem = async (id: string) => {
		if (!confirm("Supprimer ce plat ?")) return;
		await fetch(`/api/admin/menu/items/${id}`, { method: "DELETE" });
		setItems((prev) => prev.filter((i) => i.id !== id));
		showToast("Plat supprimé");
	};

	const toggleItem = async (item: MenuItem) => {
		await fetch(`/api/admin/menu/items/${item.id}`, {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ ...item, isActive: !item.isActive }),
		});
		setItems((prev) =>
			prev.map((i) =>
				i.id === item.id ? { ...i, isActive: !i.isActive } : i,
			),
		);
	};

	const currentItems = items.filter((i) => i.categoryId === selectedCat);

	return (
		<div className="p-8 max-w-6xl">
			{/* Header */}
			<div className="flex items-start justify-between mb-8">
				<div>
					<h1 className="font-heading font-extrabold text-3xl text-forest">
						La Carte
					</h1>
					<p className="text-forest/45 text-sm mt-1">
						Gérez vos catégories et plats.
					</p>
				</div>
			</div>

			{/* Toast */}
			{toast && (
				<div className="fixed top-6 right-6 z-50 bg-forest text-white px-5 py-3 rounded-xl shadow-xl text-sm font-medium flex items-center gap-2">
					<Check size={15} /> {toast}
				</div>
			)}

			{loading ? (
				<div className="grid grid-cols-3 gap-4">
					{Array.from({ length: 3 }).map((_, i) => (
						<div
							key={i}
							className="h-48 bg-white rounded-2xl animate-pulse"
						/>
					))}
				</div>
			) : (
				<div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
					{/* Categories panel */}
					<div className="bg-white rounded-2xl border border-black/5 overflow-hidden self-start">
						<div className="flex items-center justify-between px-4 py-3 border-b border-black/5">
							<p className="font-heading font-bold text-forest text-sm">
								Catégories
							</p>
							<button
								onClick={() => setCatModal({ open: true })}
								className="flex items-center gap-1 text-xs font-bold text-forest bg-sage/60 hover:bg-sage px-2.5 py-1.5 rounded-lg transition-colors"
							>
								<Plus size={12} /> Ajouter
							</button>
						</div>
						<div className="divide-y divide-black/5">
							{categories.map((cat) => (
								<div
									key={cat.id}
									className={`flex items-center gap-2 px-4 py-3 cursor-pointer transition-colors ${selectedCat === cat.id ? "bg-sage/40" : "hover:bg-beige/60"}`}
									onClick={() => setSelectedCat(cat.id)}
								>
									<span className="text-base">
										{cat.emoji}
									</span>
									<div className="flex-1 min-w-0">
										<p
											className={`font-medium text-sm truncate ${selectedCat === cat.id ? "text-forest" : "text-forest/70"}`}
										>
											{cat.name}
										</p>
										<p className="text-forest/35 text-[11px]">
											{
												items.filter(
													(i) =>
														i.categoryId === cat.id,
												).length
											}{" "}
											plats
										</p>
									</div>
									<div className="flex items-center gap-0.5 shrink-0">
										<button
											onClick={(e) => {
												e.stopPropagation();
												toggleCat(cat);
											}}
											className="p-1.5 rounded text-forest/30 hover:text-forest/60"
										>
											{cat.isActive ? (
												<ToggleRight
													size={18}
													className="text-gold"
												/>
											) : (
												<ToggleLeft size={18} />
											)}
										</button>
										<button
											onClick={(e) => {
												e.stopPropagation();
												setCatModal({
													open: true,
													editing: cat,
												});
											}}
											className="p-1.5 rounded text-forest/30 hover:text-forest hover:bg-sage/50"
										>
											<Pencil size={13} />
										</button>
										<button
											onClick={(e) => {
												e.stopPropagation();
												deleteCat(cat.id);
											}}
											className="p-1.5 rounded text-forest/20 hover:text-red-500 hover:bg-red-50"
										>
											<Trash2 size={13} />
										</button>
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Items panel */}
					<div>
						<div className="flex items-center justify-between mb-3">
							<p className="font-heading font-bold text-forest">
								{
									categories.find((c) => c.id === selectedCat)
										?.emoji
								}{" "}
								{categories.find((c) => c.id === selectedCat)
									?.name ?? "Sélectionner une catégorie"}
							</p>
							{selectedCat && (
								<button
									onClick={() => setItemModal({ open: true })}
									className="flex items-center gap-1.5 px-4 py-2 bg-forest text-white text-sm font-bold rounded-xl hover:bg-forest-light transition-colors"
								>
									<Plus size={14} /> Ajouter un plat
								</button>
							)}
						</div>

						<div className="space-y-2">
							{currentItems.length === 0 ? (
								<div className="bg-white rounded-2xl border border-black/5 p-8 text-center">
									<p className="text-forest/30 text-sm">
										Aucun plat dans cette catégorie
									</p>
								</div>
							) : (
								currentItems.map((item) => (
									<div
										key={item.id}
										className="bg-white rounded-2xl border border-black/5 flex items-center gap-4 px-5 py-4"
									>
										{/* Image */}
										{item.imageUrl && (
											<div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
												<Image
													src={
														item.imageUrl.includes(
															"unsplash.com/",
														)
															? `https://images.unsplash.com/${item.imageUrl.split("/").pop()?.split("?")[0]}?w=112&q=70&auto=format`
															: item.imageUrl
													}
													alt={item.name}
													fill
													className="object-cover"
													sizes="56px"
												/>
											</div>
										)}
										{/* Info */}
										<div className="flex-1 min-w-0">
											<div className="flex items-center gap-2">
												<p className="font-heading font-bold text-forest text-sm">
													{item.name}
												</p>
												{item.badge && (
													<span className="bg-gold/15 text-gold text-[10px] font-bold px-1.5 py-0.5 rounded-full">
														{item.badge}
													</span>
												)}
											</div>
											<p className="text-forest/45 text-xs truncate mt-0.5">
												{item.description}
											</p>
										</div>
										{/* Price */}
										<span className="font-heading font-extrabold text-forest text-base shrink-0">
											{item.price}
										</span>
										{/* Actions */}
										<div className="flex items-center gap-1 shrink-0">
											<button
												onClick={() => toggleItem(item)}
												className="p-1.5 rounded text-forest/30 hover:text-forest/60"
											>
												{item.isActive ? (
													<ToggleRight
														size={20}
														className="text-gold"
													/>
												) : (
													<ToggleLeft size={20} />
												)}
											</button>
											<button
												onClick={() =>
													setItemModal({
														open: true,
														editing: item,
													})
												}
												className="p-2 rounded-lg text-forest/40 hover:text-forest hover:bg-sage/50"
											>
												<Pencil size={15} />
											</button>
											<button
												onClick={() =>
													deleteItem(item.id)
												}
												className="p-2 rounded-lg text-forest/30 hover:text-red-500 hover:bg-red-50"
											>
												<Trash2 size={15} />
											</button>
										</div>
									</div>
								))
							)}
						</div>
					</div>
				</div>
			)}

			{/* Modals */}
			{catModal.open && (
				<CategoryModal
					initial={catModal.editing}
					onSave={saveCat}
					onClose={() => setCatModal({ open: false })}
				/>
			)}
			{itemModal.open && (
				<ItemModal
					initial={itemModal.editing}
					categories={categories}
					defaultCategoryId={selectedCat ?? undefined}
					onSave={saveItem}
					onClose={() => setItemModal({ open: false })}
				/>
			)}
		</div>
	);
}
