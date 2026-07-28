"use client";

import type { ScheduleDay } from "@/lib/types";
import { DAY_LABELS } from "@/lib/types";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";

type DisplayDay = {
	day: string;
	city: string;
	location: string;
	time: string;
	color: string;
	isEvent?: boolean;
	lat?: number | null;
	lng?: number | null;
};

const staticSchedule: DisplayDay[] = [
	{
		day: "Lundi",
		city: "Pontarlier",
		location: "Place des Déportés",
		time: "11h30 – 14h00",
		color: "bg-forest",
	},
	{
		day: "Mardi",
		city: "Morteau",
		location: "Place Georges Monnier",
		time: "11h30 – 14h00",
		color: "bg-forest-light",
	},
	{
		day: "Mercredi",
		city: "Frasne",
		location: "Marché du village",
		time: "11h30 – 14h00",
		color: "bg-forest",
	},
	{
		day: "Jeudi",
		city: "Besançon",
		location: "Parc Micaud",
		time: "11h30 – 14h00",
		color: "bg-forest-light",
	},
	{
		day: "Vendredi",
		city: "Événements",
		location: "Privatisations & festivals",
		time: "Variable",
		color: "bg-gold",
		isEvent: true,
	},
];

function dbToDisplay(db: ScheduleDay): DisplayDay {
	const colors = [
		"bg-forest",
		"bg-forest-light",
		"bg-forest",
		"bg-forest-light",
		"bg-gold",
		"bg-forest",
		"bg-forest-light",
	];
	const time =
		db.openTime && db.closeTime
			? `${db.openTime.slice(0, 5)} – ${db.closeTime.slice(0, 5)}`
			: db.openTime
				? `Dès ${db.openTime.slice(0, 5)}`
				: "Variable";
	return {
		day: DAY_LABELS[db.dayOfWeek] ?? String(db.dayOfWeek),
		city: db.city ?? "",
		location: db.locationName ?? "",
		time,
		color: colors[db.dayOfWeek] ?? "bg-forest",
		isEvent:
			db.dayOfWeek === 4 &&
			(!db.city || db.city.toLowerCase().includes("événement")),
		lat: db.lat,
		lng: db.lng,
	};
}

export default function Locations({
	dbSchedule = [],
}: {
	dbSchedule?: ScheduleDay[];
}) {
	const schedule: DisplayDay[] =
		dbSchedule.length > 0 ? dbSchedule.map(dbToDisplay) : staticSchedule;

	return (
		<section
			id="ou-nous-trouver"
			className="bg-sage/40 py-28 sm:py-36 px-6"
		>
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
						Planning Hebdomadaire
					</p>
					<h2 className="font-heading font-extrabold text-4xl sm:text-5xl xl:text-6xl text-forest leading-tight">
						Où nous
						<br />
						<span className="text-gold">trouver&nbsp;?</span>
					</h2>
					<p className="text-forest/55 text-lg mt-5 max-w-md mx-auto leading-relaxed">
						Le 360 est en mouvement. Retrouvez-nous chaque semaine
						dans ces lieux de vie.
					</p>
				</motion.div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 items-start">
					{/* Schedule timeline */}
					<div className="space-y-4">
						{schedule.map((item, i) => (
							<motion.div
								key={item.day}
								className="group flex items-center gap-5 bg-white rounded-2xl px-6 py-5
                  border border-black/5 hover:shadow-xl hover:shadow-forest/8
                  hover:-translate-y-0.5 transition-all duration-300"
								initial={{ opacity: 0, x: -30 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true, margin: "-50px" }}
								transition={{
									duration: 0.6,
									delay: i * 0.1,
									ease: [0.22, 1, 0.36, 1],
								}}
							>
								{/* Day indicator */}
								<div
									className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.color}`}
								/>

								{/* Day */}
								<div className="w-24 shrink-0">
									<p className="font-heading font-bold text-forest text-base">
										{item.day}
									</p>
								</div>

								{/* City & location */}
								<div className="flex-1 min-w-0">
									<p
										className={`font-heading font-bold text-lg leading-none mb-0.5 ${item.isEvent ? "text-gold" : "text-forest"}`}
									>
										{item.city}
									</p>
									<div className="flex items-center gap-1 text-forest/45">
										<MapPin size={11} strokeWidth={1.5} />
										{item.lat && item.lng ? (
											<a
												href={`https://www.google.com/maps?q=${item.lat},${item.lng}`}
												target="_blank"
												rel="noopener noreferrer"
												className="text-xs truncate hover:text-gold transition-colors"
											>
												{item.location}
											</a>
										) : (
											<span className="text-xs truncate">
												{item.location}
											</span>
										)}
									</div>
								</div>

								{/* Time */}
								<div className="shrink-0 flex items-center gap-1.5 text-forest/50">
									<Clock size={13} strokeWidth={1.5} />
									<span className="text-xs font-medium">
										{item.time}
									</span>
								</div>
							</motion.div>
						))}

						<motion.p
							className="text-forest/40 text-xs text-center pt-2 tracking-wide"
							initial={{ opacity: 0 }}
							whileInView={{ opacity: 1 }}
							viewport={{ once: true }}
							transition={{ delay: 0.6 }}
						>
							Planning susceptible de changer — suivez-nous sur
							Instagram pour les mises à jour.
						</motion.p>
					</div>

					{/* Map / Info card */}
					<motion.div
						className="lg:sticky lg:top-28 space-y-5"
						initial={{ opacity: 0, x: 30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, margin: "-60px" }}
						transition={{
							duration: 0.8,
							delay: 0.2,
							ease: [0.22, 1, 0.36, 1],
						}}
					>
						{/* Google Maps embed */}
						<div className="rounded-3xl overflow-hidden shadow-2xl shadow-forest/10 border border-black/5 bg-white">
							<iframe
								src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d43520.30736706484!2d6.322887!3d46.904891!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478d5b6e0d9f0001%3A0x408ab2ae4bb16a0!2sPontarlier%2C%20France!5e0!3m2!1sfr!2sfr!4v1706000000000!5m2!1sfr!2sfr"
								width="100%"
								height="340"
								style={{ border: 0 }}
								allowFullScreen
								loading="lazy"
								referrerPolicy="no-referrer-when-downgrade"
								title="Carte des emplacements Le 360"
							/>
						</div>

						{/* Private events card */}
						<div className="bg-forest rounded-2xl px-8 py-7 text-white">
							<div className="flex items-center gap-3 mb-4">
								<div className="w-9 h-9 bg-gold/15 rounded-xl flex items-center justify-center">
									<Calendar
										size={18}
										className="text-gold"
										strokeWidth={1.5}
									/>
								</div>
								<h3 className="font-heading font-bold text-lg">
									Réservations privées
								</h3>
							</div>
							<p className="text-white/60 text-sm leading-relaxed mb-5">
								Mariages, festivals, séminaires d'entreprise ou
								soirées privées — Le 360 se déplace à votre
								événement pour une expérience unique.
							</p>
							<a
								href="#contact"
								className="inline-flex items-center gap-2 bg-gold text-forest font-heading font-bold
                  text-sm px-5 py-2.5 rounded-xl hover:bg-gold-light transition-colors duration-200"
							>
								Nous contacter
							</a>
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	);
}
