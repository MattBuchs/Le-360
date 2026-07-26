"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
	{ href: "#accueil", label: "Accueil" },
	{ href: "#la-carte", label: "La Carte" },
	{ href: "#notre-histoire", label: "Notre Histoire" },
	{ href: "#ou-nous-trouver", label: "Où nous trouver" },
	{ href: "#galerie", label: "Galerie" },
	{ href: "#contact", label: "Contact" },
];

export default function Navigation() {
	const [scrolled, setScrolled] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 60);
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	// Prevent body scroll when mobile menu is open
	useEffect(() => {
		document.body.style.overflow = menuOpen ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [menuOpen]);

	return (
		<>
			<motion.header
				className={`fixed top-4 left-1/2 -translate-x-1/2 z-40 flex items-center justify-between
          px-5 py-3 rounded-2xl w-[92%] max-w-6xl transition-all duration-500 ${
				scrolled
					? "bg-white/95 backdrop-blur-2xl shadow-xl shadow-black/5 border border-black/5"
					: "bg-black/10 backdrop-blur-md border border-white/15"
			}`}
				initial={{ y: -100, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{
					duration: 0.8,
					delay: 2.8,
					ease: [0.22, 1, 0.36, 1],
				}}
			>
				{/* Logo */}
				<Link
					href="#accueil"
					className="relative w-10 h-10 shrink-0 group"
				>
					<Image
						src="/logo.png"
						alt="Le 360"
						fill
						className="object-contain transition-all duration-500 group-hover:scale-110"
					/>
				</Link>

				{/* Desktop nav links */}
				<nav className="hidden lg:flex items-center gap-7">
					{navLinks.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							className={`text-sm font-medium tracking-wide transition-colors duration-300
                relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0
                after:bg-gold after:transition-all after:duration-300 hover:after:w-full ${
					scrolled
						? "text-forest hover:text-gold"
						: "text-white/90 hover:text-white"
				}`}
						>
							{link.label}
						</Link>
					))}
				</nav>

				{/* CTA + Mobile toggle */}
				<div className="flex items-center gap-3">
					<a
						href="#contact"
						className={`hidden sm:inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-semibold
              transition-all duration-300 hover:scale-105 active:scale-95 ${
					scrolled
						? "bg-forest text-white hover:bg-forest-light shadow-md shadow-forest/20"
						: "bg-white text-forest hover:bg-white/90 shadow-md shadow-black/10"
				}`}
					>
						Commander
					</a>

					<button
						onClick={() => setMenuOpen(!menuOpen)}
						className={`lg:hidden p-2 rounded-xl transition-colors ${
							scrolled
								? "text-forest hover:bg-sage"
								: "text-white hover:bg-white/10"
						}`}
						aria-label={
							menuOpen ? "Fermer le menu" : "Ouvrir le menu"
						}
					>
						{menuOpen ? <X size={20} /> : <Menu size={20} />}
					</button>
				</div>
			</motion.header>

			{/* Mobile menu overlay */}
			<AnimatePresence>
				{menuOpen && (
					<motion.div
						className="fixed inset-0 z-30 bg-forest flex flex-col items-center justify-center gap-8 lg:hidden"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.3 }}
					>
						{/* Decorative circle */}
						<div className="absolute w-96 h-96 rounded-full bg-forest-light/30 -top-24 -right-24 blur-3xl pointer-events-none" />
						<div className="absolute w-64 h-64 rounded-full bg-gold/10 -bottom-20 -left-20 blur-2xl pointer-events-none" />

						{navLinks.map((link, i) => (
							<motion.div
								key={link.href}
								initial={{ opacity: 0, y: 24 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: 12 }}
								transition={{ delay: i * 0.07, duration: 0.4 }}
							>
								<Link
									href={link.href}
									className="text-3xl font-heading font-bold text-white hover:text-gold transition-colors duration-200"
									onClick={() => setMenuOpen(false)}
								>
									{link.label}
								</Link>
							</motion.div>
						))}

						<motion.a
							href="#contact"
							initial={{ opacity: 0, y: 24 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0 }}
							transition={{
								delay: navLinks.length * 0.07 + 0.05,
							}}
							className="mt-4 px-10 py-4 bg-gold text-forest font-heading font-bold rounded-2xl text-xl hover:bg-gold-light transition-colors"
							onClick={() => setMenuOpen(false)}
						>
							Commander
						</motion.a>

						<motion.p
							className="absolute bottom-10 text-white/25 text-xs tracking-widest uppercase"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 0.5 }}
						>
							Burgers Gourmets · Fait Maison
						</motion.p>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
