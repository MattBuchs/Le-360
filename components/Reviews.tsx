"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const reviews = [
	{
		name: "Marie L.",
		location: "Pontarlier",
		rating: 5,
		text: "Le meilleur burger que j'ai jamais mangé. La qualité des ingrédients est incomparable. Le 360 a complètement transformé ma vision du burger gourmet. Chaque visite est une découverte.",
		date: "Novembre 2024",
	},
	{
		name: "Thomas M.",
		location: "Besançon",
		rating: 5,
		text: "Un food truck qui n'a rien à envier aux meilleurs restaurants gastronomiques. Les smash burgers sont à tomber, et les frites maison sont une merveille. Je fais maintenant le trajet spécialement pour ça.",
		date: "Décembre 2024",
	},
	{
		name: "Sophie R.",
		location: "Morteau",
		rating: 5,
		text: "Expérience culinaire vraiment exceptionnelle. On sent la passion derrière chaque burger. Le Montagnard est ma commande habituelle — le munster fondu et les lardons fumés, un accord parfait !",
		date: "Octobre 2024",
	},
	{
		name: "Antoine B.",
		location: "Frasne",
		rating: 5,
		text: "Un concept unique dans la région. Les produits locaux font vraiment la différence, on le sent dans chaque bouchée. Une équipe passionnée et un accueil chaleureux. Bravo !",
		date: "Janvier 2025",
	},
	{
		name: "Camille D.",
		location: "Pontarlier",
		rating: 5,
		text: "Je cherchais un traiteur pour mon mariage et j'ai demandé au 360 de venir. Ce fut la meilleure décision ! Tous les invités ont adoré. Professionnalisme et qualité au rendez-vous.",
		date: "Septembre 2024",
	},
];

function Stars({ count }: { count: number }) {
	return (
		<div className="flex gap-0.5">
			{Array.from({ length: 5 }).map((_, i) => (
				<Star
					key={i}
					size={16}
					className={
						i < count ? "text-gold fill-gold" : "text-white/20"
					}
				/>
			))}
		</div>
	);
}

export default function Reviews() {
	const [index, setIndex] = useState(0);
	const [direction, setDirection] = useState(1);

	const next = useCallback(() => {
		setDirection(1);
		setIndex((i) => (i + 1) % reviews.length);
	}, []);

	const prev = useCallback(() => {
		setDirection(-1);
		setIndex((i) => (i - 1 + reviews.length) % reviews.length);
	}, []);

	// Auto-advance
	useEffect(() => {
		const timer = setInterval(next, 5500);
		return () => clearInterval(timer);
	}, [next]);

	const review = reviews[index];

	const variants = {
		enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
		center: { x: 0, opacity: 1 },
		exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
	};

	return (
		<section className="bg-forest py-28 sm:py-36 px-6 overflow-hidden">
			<div className="max-w-5xl mx-auto">
				{/* Header */}
				<motion.div
					className="text-center mb-14"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, margin: "-60px" }}
					transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
				>
					<p className="text-gold font-medium tracking-[0.2em] text-xs uppercase mb-4">
						Avis Clients
					</p>
					<h2 className="font-heading font-extrabold text-4xl sm:text-5xl xl:text-6xl text-white leading-tight">
						Ce que disent
						<br />
						<span className="text-gold">nos clients.</span>
					</h2>

					{/* Overall rating */}
					<div className="flex flex-col items-center gap-3 mt-8">
						<div className="flex gap-1">
							{Array.from({ length: 5 }).map((_, i) => (
								<Star
									key={i}
									size={22}
									className="text-gold fill-gold"
								/>
							))}
						</div>
						<p className="text-white/50 text-sm font-medium">
							<span className="text-white font-bold text-lg">
								4,9
							</span>{" "}
							/ 5 · Basé sur 230+ avis Google
						</p>
					</div>
				</motion.div>

				{/* Carousel */}
				<div className="relative">
					<AnimatePresence mode="wait" custom={direction}>
						<motion.div
							key={index}
							custom={direction}
							variants={variants}
							initial="enter"
							animate="center"
							exit="exit"
							transition={{
								duration: 0.45,
								ease: [0.22, 1, 0.36, 1],
							}}
							className="bg-white/8 border border-white/10 rounded-3xl p-8 sm:p-12 text-center"
						>
							{/* Quote */}
							<div className="text-gold/30 font-heading text-7xl leading-none mb-2 select-none">
								"
							</div>

							<Stars count={review.rating} />

							<p className="text-white/80 text-lg sm:text-xl leading-relaxed my-7 max-w-2xl mx-auto font-body">
								{review.text}
							</p>

							<div className="flex flex-col items-center gap-1">
								<p className="font-heading font-bold text-white text-lg">
									{review.name}
								</p>
								<p className="text-white/40 text-sm">
									{review.location} · {review.date}
								</p>
							</div>
						</motion.div>
					</AnimatePresence>

					{/* Navigation */}
					<div className="flex items-center justify-center gap-5 mt-8">
						<button
							onClick={prev}
							className="w-11 h-11 rounded-full border border-white/15 bg-white/5
                flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10
                transition-all duration-200"
							aria-label="Avis précédent"
						>
							<ChevronLeft size={18} />
						</button>

						{/* Dots */}
						<div className="flex gap-2">
							{reviews.map((_, i) => (
								<button
									key={i}
									onClick={() => {
										setDirection(i > index ? 1 : -1);
										setIndex(i);
									}}
									className={`h-1.5 rounded-full transition-all duration-300 ${
										i === index
											? "w-6 bg-gold"
											: "w-1.5 bg-white/25 hover:bg-white/40"
									}`}
									aria-label={`Aller à l'avis ${i + 1}`}
								/>
							))}
						</div>

						<button
							onClick={next}
							className="w-11 h-11 rounded-full border border-white/15 bg-white/5
                flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10
                transition-all duration-200"
							aria-label="Avis suivant"
						>
							<ChevronRight size={18} />
						</button>
					</div>
				</div>
			</div>
		</section>
	);
}
