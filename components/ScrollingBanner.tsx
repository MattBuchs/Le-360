"use client";

const items = [
	"Burgers Gourmets",
	"Food Truck",
	"Fait Maison",
	"Produits Locaux",
	"Cuisson à la Commande",
	"Frites Fraîches",
	"Smash Burgers",
	"Pulled Beef",
	"Ingrédients Frais",
	"Franche-Comté",
];

const doubled = [...items, ...items];

export default function ScrollingBanner() {
	return (
		<section className="bg-forest py-4 overflow-hidden" aria-hidden="true">
			<div className="flex whitespace-nowrap">
				<div className="animate-scroll-x flex shrink-0 items-center">
					{doubled.map((item, i) => (
						<span
							key={i}
							className="inline-flex items-center gap-5 mx-6 text-white/60 text-[0.7rem] font-medium tracking-[0.2em] uppercase"
						>
							<span className="text-gold text-base shrink-0">
								✦
							</span>
							{item}
						</span>
					))}
				</div>
			</div>
		</section>
	);
}
