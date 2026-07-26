import { FacebookIcon, InstagramIcon } from "@/components/SocialIcons";
import { MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
	{ href: "#accueil", label: "Accueil" },
	{ href: "#la-carte", label: "La Carte" },
	{ href: "#notre-histoire", label: "Notre Histoire" },
	{ href: "#ou-nous-trouver", label: "Où nous trouver" },
	{ href: "#galerie", label: "Galerie" },
	{ href: "#contact", label: "Contact" },
];

const socials = [
	{
		icon: InstagramIcon,
		href: "https://instagram.com/le360burger",
		label: "Instagram",
	},
	{ icon: FacebookIcon, href: "https://facebook.com", label: "Facebook" },
];

export default function Footer() {
	return (
		<footer className="bg-forest text-white">
			{/* Main footer */}
			<div className="max-w-7xl mx-auto px-6 py-16 sm:py-20">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
					{/* Brand */}
					<div className="space-y-5">
						<div className="relative w-16 h-16">
							<Image
								src="/logo.png"
								alt="Le 360"
								fill
								className="object-contain"
							/>
						</div>
						<div>
							<p className="font-heading font-bold text-xl text-white">
								Le 360
							</p>
							<p className="text-white/45 text-sm mt-1 tracking-wide">
								Burgers Gourmets · Food Truck · Fait Maison
							</p>
						</div>
						<p className="text-white/45 text-sm leading-relaxed max-w-xs">
							L'art du burger artisanal au cœur de la
							Franche-Comté. Des ingrédients frais, une passion
							sincère.
						</p>
						{/* Socials */}
						<div className="flex gap-3 pt-2">
							{socials.map((s) => {
								const Icon = s.icon;
								return (
									<a
										key={s.label}
										href={s.href}
										target="_blank"
										rel="noopener noreferrer"
										className="w-10 h-10 bg-white/8 hover:bg-gold/20 rounded-xl
                      flex items-center justify-center text-white/60 hover:text-gold
                      transition-all duration-200 border border-white/8"
										aria-label={s.label}
									>
										<Icon size={17} />
									</a>
								);
							})}
						</div>
					</div>

					{/* Navigation */}
					<div>
						<p className="text-white/30 text-xs font-medium tracking-[0.15em] uppercase mb-5">
							Navigation
						</p>
						<nav className="space-y-3">
							{navLinks.map((link) => (
								<Link
									key={link.href}
									href={link.href}
									className="block text-white/55 hover:text-white text-sm transition-all duration-200
                    hover:translate-x-1"
								>
									{link.label}
								</Link>
							))}
						</nav>
					</div>

					{/* Hours & Location */}
					<div>
						<p className="text-white/30 text-xs font-medium tracking-[0.15em] uppercase mb-5">
							Horaires
						</p>
						<div className="space-y-3 text-sm text-white/55">
							{[
								{ day: "Lundi", city: "Pontarlier" },
								{ day: "Mardi", city: "Morteau" },
								{ day: "Mercredi", city: "Frasne" },
								{ day: "Jeudi", city: "Besançon" },
								{ day: "Vendredi", city: "Événements" },
							].map((item) => (
								<div key={item.day} className="flex gap-3">
									<span className="w-20 text-white/35">
										{item.day}
									</span>
									<span className="text-white/65">
										{item.city}
									</span>
								</div>
							))}
							<div className="flex items-center gap-2 text-white/35 pt-1 text-xs">
								<MapPin size={12} strokeWidth={1.5} />
								<span>11h30 – 14h00 · Lun–Jeu</span>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Bottom bar */}
			<div className="border-t border-white/8">
				<div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
					<p className="text-white/25 text-xs">
						© {new Date().getFullYear()} Le 360 · Tous droits
						réservés
					</p>
					<p className="text-white/20 text-xs">
						Franche-Comté, France
					</p>
				</div>
			</div>
		</footer>
	);
}
