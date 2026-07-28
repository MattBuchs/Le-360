"use client";

import type {
	MenuCategory as DbCategory,
	MenuItem as DbItem,
} from "@/lib/types";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

type MenuItem = {
	name: string;
	desc: string;
	price: string;
	img: string;
	badge?: string;
};

type Category = {
	id: string;
	label: string;
	emoji: string;
	items: MenuItem[];
};

const menu: Category[] = [
	{
		id: "smash",
		label: "Smash Burgers",
		emoji: "🍔",
		items: [
			{
				name: "Le Classic 360",
				desc: "Double smash patty, cheddar affiné, sauce secrète maison, pickles artisanaux, oignons caramélisés",
				price: "12,50€",
				img: "photo-1568901346375-23c9450c58cd",
				badge: "Signature",
			},
			{
				name: "Le Truffe Noire",
				desc: "Double smash, brie de Meaux fondu, huile de truffe noire, roquette fraîche, mayo truffe",
				price: "15,90€",
				img: "photo-1571091718767-18b5b1457add",
				badge: "Premium",
			},
			{
				name: "Le Montagnard",
				desc: "Double smash, munster fondu, lardons fumés artisanaux, moutarde à l'ancienne, salade",
				price: "13,90€",
				img: "photo-1586190848861-99aa4a171e90",
			},
		],
	},
	{
		id: "beef",
		label: "Pulled Beef",
		emoji: "🥩",
		items: [
			{
				name: "Le Charolais",
				desc: "Pulled beef confit 12h, cheddar fondu, sauce BBQ fumée maison, oignons confits",
				price: "14,50€",
				img: "photo-1553979459-d2229ba7433b",
				badge: "Best-seller",
			},
			{
				name: "Le Rustique",
				desc: "Pulled beef, fromage de chèvre frais, miel de montagne, noix caramélisées, roquette",
				price: "14,90€",
				img: "photo-1512152272829-e3139592d56f",
			},
		],
	},
	{
		id: "pork",
		label: "Pulled Pork",
		emoji: "🐷",
		items: [
			{
				name: "Le Comtois",
				desc: "Pulled pork fondant, comté 18 mois, sauce moutarde fine, cornichons, salade frisée",
				price: "13,50€",
				img: "photo-1565299507177-b0ac66763828",
				badge: "Local",
			},
			{
				name: "Le Fumé",
				desc: "Pulled pork fumé au bois de hêtre, cheddar, coleslaw maison, sauce Tennessee",
				price: "13,90€",
				img: "photo-1553979459-d2229ba7433b",
			},
		],
	},
	{
		id: "chicken",
		label: "Chicken Burger",
		emoji: "🐔",
		items: [
			{
				name: "Le Crispy",
				desc: "Filet de poulet croustillant, mayo citron confit, avocat frais, pickles maison",
				price: "12,50€",
				img: "photo-1585032226651-759b368d7246",
			},
			{
				name: "Le Thaï",
				desc: "Filet mariné sauce thaï, coriandre fraîche, carotte râpée, piment doux, sésame",
				price: "12,90€",
				img: "photo-1568901346375-23c9450c58cd",
				badge: "Nouveau",
			},
		],
	},
	{
		id: "frites-loaded",
		label: "Loaded Fries",
		emoji: "🍟",
		items: [
			{
				name: "Les Frites 360",
				desc: "Frites maison, sauce fromagère onctueuse, lardons fumés, oignons frits croustillants",
				price: "7,50€",
				img: "photo-1543352634-a1c51d9f1fa7",
				badge: "Must-try",
			},
			{
				name: "Les Frites Truffe",
				desc: "Frites maison, huile de truffe, parmesan affiné, ciboulette fraîche",
				price: "8,90€",
				img: "photo-1550317138-10000687a72b",
				badge: "Premium",
			},
		],
	},
	{
		id: "frites",
		label: "Frites Maison",
		emoji: "🥔",
		items: [
			{
				name: "Frites Fraîches",
				desc: "Pommes de terre fraîches, coupées à la main, dorées à la perfection",
				price: "4,50€",
				img: "photo-1541592106381-b31e9677c0e5",
			},
			{
				name: "Frites Patate Douce",
				desc: "Patates douces biologiques, légèrement sucrées, sauce sriracha-mayo",
				price: "5,50€",
				img: "photo-1543352634-a1c51d9f1fa7",
			},
		],
	},
	{
		id: "desserts",
		label: "Desserts",
		emoji: "🍫",
		items: [
			{
				name: "Brownie Maison",
				desc: "Chocolat noir 70%, noix de pécan grillées, fleur de sel",
				price: "4,50€",
				img: "photo-1606313564200-e75d5e30ef07",
			},
			{
				name: "Cookie Géant",
				desc: "Double chocolat, noisettes, beurre de cacahuète — à partager ou pas",
				price: "4,90€",
				img: "photo-1558961363-fa8fdf82db35",
			},
			{
				name: "Cheesecake du Jour",
				desc: "Recette créative du chef, aux fruits de saison",
				price: "5,50€",
				img: "photo-1567171466814-4ede929e4285",
			},
		],
	},
	{
		id: "boissons",
		label: "Boissons",
		emoji: "🥤",
		items: [
			{
				name: "Limonade Artisanale",
				desc: "Citron pressé & menthe fraîche, ou gingembre & citron vert",
				price: "3,50€",
				img: "photo-1621996346565-e3dbc646d9a9",
			},
			{
				name: "Kombucha",
				desc: "Brassé localement — Pêche & Gingembre",
				price: "4,50€",
				img: "photo-1544145945-f90425340c7e",
				badge: "Bio",
			},
			{
				name: "Soda & Eau",
				desc: "Coca-Cola, Sprite, San Pellegrino",
				price: "dès 2,50€",
				img: "photo-1554866585-cd94860890b7",
			},
		],
	},
];

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
	return (
		<motion.article
			className="group bg-white rounded-[20px] overflow-hidden border border-black/5
        hover:shadow-2xl hover:shadow-black/8 hover:-translate-y-1.5 transition-all duration-400
        cursor-pointer"
			initial={{ opacity: 0, y: 30 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: 20 }}
			transition={{
				duration: 0.45,
				delay: index * 0.07,
				ease: [0.22, 1, 0.36, 1],
			}}
		>
			{/* Image */}
			<div className="relative aspect-4/3 overflow-hidden">
				<Image
					src={
						item.img.startsWith("http")
							? item.img
							: `https://images.unsplash.com/${item.img}?w=600&q=75&auto=format&fit=crop`
					}
					alt={item.name}
					fill
					className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
					sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
				/>
				{item.badge && (
					<span
						className="absolute top-3 right-3 bg-gold text-forest text-[10px] font-bold
            tracking-wider px-2.5 py-1 rounded-full uppercase shadow-lg"
					>
						{item.badge}
					</span>
				)}
			</div>

			{/* Content */}
			<div className="p-5">
				<div className="flex items-start justify-between gap-3 mb-2">
					<h3 className="font-heading font-bold text-forest text-lg leading-snug">
						{item.name}
					</h3>
					<span className="font-heading font-extrabold text-gold text-lg shrink-0">
						{item.price}
					</span>
				</div>
				<p className="text-forest/55 text-sm leading-relaxed">
					{item.desc}
				</p>
			</div>
		</motion.article>
	);
}

export default function Menu({
	dbCategories = [],
	dbItems = [],
}: {
	dbCategories?: DbCategory[];
	dbItems?: DbItem[];
}) {
	// Build display data from DB if available, else fall back to static
	const displayMenu: Category[] =
		dbCategories.length > 0
			? dbCategories.map((cat) => ({
					id: cat.slug,
					label: cat.name,
					emoji: cat.emoji ?? "",
					items: dbItems
						.filter((item) => item.categoryId === cat.id)
						.map((item) => ({
							name: item.name,
							desc: item.description ?? "",
							price: item.price,
							img: item.imageUrl ?? "",
							badge: item.badge ?? undefined,
						})),
				}))
			: menu;

	const [activeCategory, setActiveCategory] = useState(
		displayMenu[0]?.id ?? "smash",
	);

	const current =
		displayMenu.find((c) => c.id === activeCategory) ?? displayMenu[0];

	return (
		<section id="la-carte" className="bg-white py-28 sm:py-36 px-6">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<motion.div
					className="text-center mb-14"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, margin: "-60px" }}
					transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
				>
					<p className="text-gold font-medium tracking-[0.2em] text-xs uppercase mb-4">
						Notre Carte
					</p>
					<h2 className="font-heading font-extrabold text-4xl sm:text-5xl xl:text-6xl text-forest leading-tight">
						Des créations
						<br />
						<span className="text-gold">
							qui font la différence.
						</span>
					</h2>
				</motion.div>

				{/* Category tabs */}
				<motion.div
					className="flex flex-wrap justify-center gap-2 mb-12"
					initial={{ opacity: 0, y: 16 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, delay: 0.15 }}
				>
					{displayMenu.map((cat) => (
						<button
							key={cat.id}
							onClick={() => setActiveCategory(cat.id)}
							className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium
                transition-all duration-300 ${
					activeCategory === cat.id
						? "bg-forest text-white shadow-lg shadow-forest/20"
						: "bg-sage/60 text-forest/70 hover:bg-sage hover:text-forest"
				}`}
						>
							<span>{cat.emoji}</span>
							{cat.label}
						</button>
					))}
				</motion.div>

				{/* Grid */}
				<AnimatePresence mode="wait">
					<motion.div
						key={activeCategory}
						className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
					>
						{current.items.map((item, i) => (
							<MenuCard key={item.name} item={item} index={i} />
						))}
					</motion.div>
				</AnimatePresence>

				{/* Allergen note */}
				<motion.p
					className="text-center text-forest/35 text-xs mt-12 tracking-wide"
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true }}
				>
					Tous nos burgers peuvent être préparés sans gluten sur
					demande. Prix TTC. Allergènes disponibles sur demande.
				</motion.p>
			</div>
		</section>
	);
}
