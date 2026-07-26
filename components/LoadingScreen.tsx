"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const timer = setTimeout(() => setLoading(false), 2600);
		return () => clearTimeout(timer);
	}, []);

	return (
		<AnimatePresence>
			{loading && (
				<motion.div
					className="fixed inset-0 z-9999 bg-forest flex flex-col items-center justify-center gap-10"
					exit={{ opacity: 0 }}
					transition={{ duration: 0.9, ease: "easeInOut" }}
				>
					{/* Logo */}
					<motion.div
						className="relative w-44 h-44 overflow-hidden rounded-2xl border-2 border-gold shadow-2xl shadow-gold/25"
						initial={{ opacity: 0, scale: 0.75 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
					>
						<Image
							src="/logo.png"
							alt="Le 360"
							fill
							className="object-contain"
							priority
						/>
					</motion.div>

					{/* Tagline */}
					<motion.p
						className="text-white/40 text-xs tracking-[0.3em] uppercase font-body"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.6, delay: 0.5 }}
					>
						Burgers Gourmets · Fait Maison
					</motion.p>

					{/* Progress bar */}
					<motion.div className="w-28 h-px bg-white/10 rounded-full overflow-hidden">
						<motion.div
							className="h-full bg-gold rounded-full"
							initial={{ width: "0%" }}
							animate={{ width: "100%" }}
							transition={{ duration: 2.2, ease: "easeInOut" }}
						/>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
