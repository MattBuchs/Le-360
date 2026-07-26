"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

export default function Hero() {
	const ref = useRef<HTMLElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end start"],
	});
	const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
	const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
	const contentY = useTransform(scrollYProgress, [0, 0.6], ["0%", "-8%"]);

	return (
		<section
			id="accueil"
			ref={ref}
			className="relative h-screen min-h-170 overflow-hidden flex items-center justify-center"
		>
			{/* Background with parallax */}
			<motion.div
				style={{ y: bgY }}
				className="absolute inset-0 scale-110 z-0"
			>
				<Image
					src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1920&q=80&auto=format&fit=crop"
					alt="Burger gourmet Le 360"
					fill
					className="object-cover"
					priority
					sizes="100vw"
				/>
			</motion.div>

			{/* Overlay gradient */}
			<div className="absolute inset-0 z-10 bg-linear-to-b from-black/55 via-black/35 to-black/75" />

			{/* Content */}
			<motion.div
				style={{ opacity: contentOpacity, y: contentY }}
				className="relative z-20 flex flex-col items-center text-center px-6 max-w-5xl mx-auto"
			>
				{/* Logo */}
				<motion.div
					className="relative w-28 h-28 mb-8 drop-shadow-2xl"
					initial={{ opacity: 0, scale: 0.7 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{
						duration: 1.1,
						delay: 2.7,
						ease: [0.22, 1, 0.36, 1],
					}}
				>
					<Image
						src="/logo.png"
						alt="Le 360"
						fill
						className="object-contain"
					/>
				</motion.div>

				{/* Title */}
				<motion.h1
					className="font-heading font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem]
            text-white leading-[1.05] tracking-tight mb-6"
					initial={{ opacity: 0, y: 40 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{
						duration: 0.9,
						delay: 3.0,
						ease: [0.22, 1, 0.36, 1],
					}}
				>
					Le burger qui vaut
					<br />
					<span className="text-gold">le détour.</span>
				</motion.h1>

				{/* Separator */}
				<motion.div
					className="w-16 h-px bg-gold/60 mb-6"
					initial={{ scaleX: 0 }}
					animate={{ scaleX: 1 }}
					transition={{ duration: 0.7, delay: 3.3 }}
				/>

				{/* Subtitle */}
				<motion.p
					className="text-white/70 text-lg sm:text-xl max-w-lg leading-relaxed mb-10 font-body"
					initial={{ opacity: 0, y: 24 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 3.4, ease: "easeOut" }}
				>
					Des burgers gourmets préparés avec des ingrédients frais,
					des frites maison et une cuisson à la commande.
				</motion.p>

				{/* Buttons */}
				<motion.div
					className="flex flex-col sm:flex-row gap-4"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7, delay: 3.65, ease: "easeOut" }}
				>
					<a
						href="#la-carte"
						className="px-9 py-4 bg-gold text-forest font-heading font-bold rounded-2xl text-[0.95rem]
              tracking-wide hover:bg-gold-light transition-all duration-300 hover:scale-105
              active:scale-95 shadow-xl shadow-gold/20"
					>
						Voir la carte
					</a>
					<a
						href="#ou-nous-trouver"
						className="px-9 py-4 border-2 border-white/50 text-white font-heading font-semibold
              rounded-2xl text-[0.95rem] tracking-wide hover:bg-white/10 hover:border-white/80
              transition-all duration-300 backdrop-blur-sm"
					>
						Nous trouver
					</a>
				</motion.div>
			</motion.div>

			{/* Scroll indicator */}
			<motion.div
				className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/40"
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ delay: 4.3, duration: 0.8 }}
			>
				<span className="text-[10px] tracking-[0.25em] uppercase font-medium">
					Découvrir
				</span>
				<motion.div
					animate={{ y: [0, 7, 0] }}
					transition={{
						duration: 2,
						repeat: Infinity,
						ease: "easeInOut",
					}}
				>
					<ChevronDown size={18} />
				</motion.div>
			</motion.div>
		</section>
	);
}
