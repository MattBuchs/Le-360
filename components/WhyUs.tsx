"use client";

import { motion } from "framer-motion";
import { Clock, Flame, Leaf, MapPin } from "lucide-react";

const features = [
	{
		icon: Leaf,
		title: "Ingrédients Frais",
		desc: "Sélectionnés chaque matin auprès de producteurs locaux, nos ingrédients garantissent fraîcheur et saveur optimales.",
	},
	{
		icon: MapPin,
		title: "Produits Locaux",
		desc: "Partenaires directs d'éleveurs et producteurs de Franche-Comté pour des saveurs authentiques et traçables.",
	},
	{
		icon: Flame,
		title: "Frites Maison",
		desc: "Coupées à la main chaque matin et frites à la commande pour un croustillant parfait à chaque service.",
	},
	{
		icon: Clock,
		title: "Cuisson à la Commande",
		desc: "Chaque burger est préparé au moment de votre commande. Aucun compromis sur la qualité ni la fraîcheur.",
	},
];

export default function WhyUs() {
	return (
		<section className="bg-beige py-28 sm:py-36 px-6">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<motion.div
					className="text-center mb-16"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, margin: "-60px" }}
					transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
				>
					<p className="text-gold font-medium tracking-[0.2em] text-xs uppercase mb-4">
						L'Expérience 360
					</p>
					<h2 className="font-heading font-extrabold text-4xl sm:text-5xl xl:text-6xl text-forest leading-tight">
						Pourquoi choisir
						<br />
						<span className="text-gold">Le 360&nbsp;?</span>
					</h2>
				</motion.div>

				{/* Cards */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
					{features.map((feat, i) => {
						const Icon = feat.icon;
						return (
							<motion.div
								key={feat.title}
								className="group flex flex-col items-start gap-5 bg-white rounded-[20px] p-8
                  border border-black/5 hover:shadow-2xl hover:shadow-forest/8
                  hover:-translate-y-2 transition-all duration-400 cursor-default"
								initial={{ opacity: 0, y: 36 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, margin: "-50px" }}
								transition={{
									duration: 0.6,
									delay: i * 0.1,
									ease: [0.22, 1, 0.36, 1],
								}}
							>
								{/* Icon */}
								<div
									className="w-12 h-12 bg-sage rounded-2xl flex items-center justify-center
                  group-hover:bg-gold/15 transition-colors duration-300"
								>
									<Icon
										size={22}
										className="text-forest group-hover:text-gold transition-colors duration-300"
										strokeWidth={1.75}
									/>
								</div>

								<div>
									<h3 className="font-heading font-bold text-forest text-xl mb-2">
										{feat.title}
									</h3>
									<p className="text-forest/55 text-sm leading-relaxed">
										{feat.desc}
									</p>
								</div>
							</motion.div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
