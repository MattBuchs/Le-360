"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const stats = [
	{ value: "4+", label: "Années d'aventure" },
	{ value: "12k+", label: "Burgers servis" },
	{ value: "4.9★", label: "Note Google" },
];

const fadeUp = (delay = 0) => ({
	initial: { opacity: 0, y: 36 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true, margin: "-80px" },
	transition: {
		duration: 0.75,
		delay,
		ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
	},
});

export default function About() {
	return (
		<section id="notre-histoire" className="bg-beige py-28 sm:py-36 px-6">
			<div className="max-w-7xl mx-auto">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-28 items-center">
					{/* Image column */}
					<motion.div
						className="relative"
						initial={{ opacity: 0, x: -50 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, margin: "-80px" }}
						transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
					>
						<div className="relative aspect-4/5 rounded-3xl overflow-hidden shadow-2xl shadow-forest/10">
							<Image
								src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80&auto=format&fit=crop"
								alt="La passion derrière Le 360"
								fill
								className="object-cover"
								sizes="(max-width: 1024px) 90vw, 45vw"
							/>
							{/* Color overlay */}
							<div className="absolute inset-0 bg-forest/10" />
						</div>

						{/* Floating badge */}
						<motion.div
							className="absolute -right-4 sm:-right-8 bottom-10 bg-gold text-forest rounded-2xl px-6 py-4
                shadow-2xl shadow-gold/25 border border-gold/20"
							initial={{ opacity: 0, x: 30, scale: 0.9 }}
							whileInView={{ opacity: 1, x: 0, scale: 1 }}
							viewport={{ once: true }}
							transition={{
								delay: 0.4,
								duration: 0.6,
								ease: [0.22, 1, 0.36, 1],
							}}
						>
							<p className="font-heading font-extrabold text-2xl leading-none">
								2020
							</p>
							<p className="text-forest/80 text-xs font-medium mt-1 tracking-wide">
								L'aventure commence
							</p>
						</motion.div>

						{/* Decorative element */}
						<div className="absolute -top-6 -left-6 w-24 h-24 rounded-full border-2 border-sage/80 -z-10" />
					</motion.div>

					{/* Text column */}
					<div className="flex flex-col gap-7">
						<motion.p
							className="text-gold font-medium tracking-[0.2em] text-xs uppercase"
							{...fadeUp(0)}
						>
							Notre Histoire
						</motion.p>

						<motion.h2
							className="font-heading font-extrabold text-4xl sm:text-5xl xl:text-6xl text-forest leading-tight"
							{...fadeUp(0.08)}
						>
							Une passion
							<br />
							<span className="font-extrabold text-gold">
								qui se goûte.
							</span>
						</motion.h2>

						<motion.div
							className="space-y-4 text-forest/65 text-[1.05rem] leading-[1.8]"
							{...fadeUp(0.16)}
						>
							<p>
								Le 360, c'est l'histoire d'une passion pour la
								gastronomie accessible. Né à Pontarlier, notre
								food truck sillonne la Franche-Comté avec une
								philosophie simple&nbsp;: offrir une expérience
								culinaire d'exception, à chaque bouchée.
							</p>
							<p>
								Chaque burger est une création artisanale,
								pensée pour sublimer des produits locaux et de
								saison. Nous travaillons avec des éleveurs et
								producteurs de la région pour garantir la
								traçabilité et la qualité de chaque ingrédient.
							</p>
						</motion.div>

						{/* Stats */}
						<motion.div
							className="grid grid-cols-3 gap-4 pt-4 border-t border-forest/10 mt-2"
							{...fadeUp(0.24)}
						>
							{stats.map((s) => (
								<div key={s.label} className="text-center py-4">
									<p className="font-heading font-extrabold text-3xl text-forest">
										{s.value}
									</p>
									<p className="text-forest/50 text-xs mt-1.5 tracking-wide leading-tight">
										{s.label}
									</p>
								</div>
							))}
						</motion.div>

						<motion.a
							href="#la-carte"
							className="self-start flex items-center gap-3 text-forest font-heading font-semibold
                text-sm tracking-wide group"
							{...fadeUp(0.3)}
						>
							<span className="w-10 h-px bg-forest group-hover:w-16 transition-all duration-300" />
							Découvrir la carte
						</motion.a>
					</div>
				</div>
			</div>
		</section>
	);
}
