"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const photos = [
	{
		id: 1,
		src: "photo-1568901346375-23c9450c58cd",
		alt: "Le Classic 360 — notre signature",
		tall: true,
	},
	{
		id: 2,
		src: "photo-1571091718767-18b5b1457add",
		alt: "Smash Burger en cours de préparation",
		tall: false,
	},
	{
		id: 3,
		src: "photo-1550317138-10000687a72b",
		alt: "Frites maison croustillantes",
		tall: false,
	},
	{
		id: 4,
		src: "photo-1553979459-d2229ba7433b",
		alt: "Le Charolais — Pulled Beef 12h",
		tall: true,
	},
	{
		id: 5,
		src: "photo-1565299507177-b0ac66763828",
		alt: "Pulled Pork Le Comtois",
		tall: false,
	},
	{
		id: 6,
		src: "photo-1512152272829-e3139592d56f",
		alt: "Burger artisanal Le 360",
		tall: false,
	},
	{
		id: 7,
		src: "photo-1543352634-a1c51d9f1fa7",
		alt: "Loaded Fries 360",
		tall: false,
	},
	{
		id: 8,
		src: "photo-1585032226651-759b368d7246",
		alt: "Chicken Crispy Burger",
		tall: true,
	},
];

export default function Gallery() {
	const [lightbox, setLightbox] = useState<(typeof photos)[number] | null>(
		null,
	);

	return (
		<section id="galerie" className="bg-white py-28 sm:py-36 px-6">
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
						Galerie
					</p>
					<h2 className="font-heading font-extrabold text-4xl sm:text-5xl xl:text-6xl text-forest leading-tight">
						L'art du burger
						<br />
						<span className="text-gold">en images.</span>
					</h2>
				</motion.div>

				{/* Masonry grid */}
				<div className="columns-2 md:columns-3 xl:columns-4 gap-4 space-y-4">
					{photos.map((photo, i) => (
						<motion.button
							key={photo.id}
							className="group relative w-full block overflow-hidden rounded-2xl
                focus-visible:outline-2 focus-visible:outline-gold break-inside-avoid"
							onClick={() => setLightbox(photo)}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, margin: "-60px" }}
							transition={{
								duration: 0.6,
								delay: (i % 4) * 0.08,
								ease: [0.22, 1, 0.36, 1],
							}}
							aria-label={`Voir ${photo.alt}`}
						>
							<div
								className={`relative w-full overflow-hidden rounded-2xl ${photo.tall ? "aspect-2/3" : "aspect-4/3"}`}
							>
								<Image
									src={`https://images.unsplash.com/${photo.src}?w=600&q=75&auto=format&fit=crop`}
									alt={photo.alt}
									fill
									className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
									sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
								/>
								{/* Hover overlay */}
								<div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/40 transition-colors duration-300 flex items-center justify-center">
									<div
										className="opacity-0 group-hover:opacity-100 transition-opacity duration-300
                    w-11 h-11 bg-white/15 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30"
									>
										<ZoomIn
											size={18}
											className="text-white"
										/>
									</div>
								</div>
							</div>
						</motion.button>
					))}
				</div>
			</div>

			{/* Lightbox */}
			<AnimatePresence>
				{lightbox && (
					<motion.div
						className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={() => setLightbox(null)}
					>
						<motion.div
							className="relative max-w-4xl max-h-[90vh] w-full"
							initial={{ scale: 0.9, opacity: 0 }}
							animate={{ scale: 1, opacity: 1 }}
							exit={{ scale: 0.95, opacity: 0 }}
							transition={{
								duration: 0.3,
								ease: [0.22, 1, 0.36, 1],
							}}
							onClick={(e) => e.stopPropagation()}
						>
							<div className="relative rounded-2xl overflow-hidden aspect-4/3">
								<Image
									src={`https://images.unsplash.com/${lightbox.src}?w=1200&q=85&auto=format&fit=crop`}
									alt={lightbox.alt}
									fill
									className="object-cover"
									sizes="90vw"
								/>
							</div>
							<p className="text-white/60 text-sm text-center mt-4">
								{lightbox.alt}
							</p>

							<button
								className="absolute -top-4 -right-4 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full
                  flex items-center justify-center text-white border border-white/20
                  hover:bg-white/20 transition-colors"
								onClick={() => setLightbox(null)}
								aria-label="Fermer"
							>
								<X size={18} />
							</button>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</section>
	);
}
