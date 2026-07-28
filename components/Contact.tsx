"use client";

import { FacebookIcon, InstagramIcon } from "@/components/SocialIcons";
import { motion } from "framer-motion";
import { CheckCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

const contacts = [
	{
		icon: Phone,
		label: "Téléphone",
		value: "+33 6 XX XX XX XX",
		href: "tel:+336XXXXXXXX",
	},
	{
		icon: Mail,
		label: "Email",
		value: "hello@le360burger.fr",
		href: "mailto:hello@le360burger.fr",
	},
	{
		icon: InstagramIcon,
		label: "Instagram",
		value: "@le360burger",
		href: "https://instagram.com/le360burger",
	},
	{
		icon: FacebookIcon,
		label: "Facebook",
		value: "Le 360 Burger",
		href: "https://facebook.com",
	},
];

export default function Contact() {
	const [form, setForm] = useState({
		name: "",
		email: "",
		subject: "",
		message: "",
	});
	const [sent, setSent] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	const handleChange = (
		e: React.ChangeEvent<
			HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
		>,
	) => {
		setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError("");
		try {
			const res = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(form),
			});
			if (!res.ok) {
				const data = await res.json().catch(() => ({}));
				throw new Error(data.error ?? "Erreur serveur");
			}
			setSent(true);
		} catch (err: unknown) {
			setError(
				err instanceof Error ? err.message : "Une erreur est survenue.",
			);
		} finally {
			setLoading(false);
		}
	};

	const inputClass = `w-full bg-white border border-black/8 rounded-xl px-5 py-4 text-forest
    text-sm placeholder:text-forest/35 focus:outline-none focus:ring-2 focus:ring-gold/50
    focus:border-gold/50 transition-all duration-200 font-body`;

	return (
		<section id="contact" className="bg-beige py-28 sm:py-36 px-6">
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
						Contact
					</p>
					<h2 className="font-heading font-extrabold text-4xl sm:text-5xl xl:text-6xl text-forest leading-tight">
						Travaillons
						<br />
						<span className="text-gold">ensemble.</span>
					</h2>
				</motion.div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
					{/* Left — contact info */}
					<motion.div
						className="space-y-8"
						initial={{ opacity: 0, x: -30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, margin: "-60px" }}
						transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
					>
						<div className="space-y-2">
							<h3 className="font-heading font-bold text-2xl text-forest">
								Nous écrire
							</h3>
							<p className="text-forest/55 leading-relaxed text-[1.05rem]">
								Pour une privatisation, un renseignement ou
								simplement pour nous dire bonjour — nous
								répondons sous 24h.
							</p>
						</div>

						{/* Contact links */}
						<div className="space-y-3">
							{contacts.map((c) => {
								const Icon = c.icon;
								return (
									<a
										key={c.label}
										href={c.href}
										target={
											c.href.startsWith("http")
												? "_blank"
												: undefined
										}
										rel={
											c.href.startsWith("http")
												? "noopener noreferrer"
												: undefined
										}
										className="group flex items-center gap-4 bg-white rounded-2xl px-6 py-4
                      border border-black/5 hover:shadow-lg hover:shadow-forest/8
                      hover:-translate-y-0.5 transition-all duration-300"
									>
										<div
											className="w-10 h-10 bg-sage rounded-xl flex items-center justify-center
                      group-hover:bg-gold/15 transition-colors duration-200"
										>
											<Icon
												size={18}
												className="text-forest group-hover:text-gold transition-colors"
												strokeWidth={1.75}
											/>
										</div>
										<div>
											<p className="text-forest/40 text-xs mb-0.5 font-medium">
												{c.label}
											</p>
											<p className="font-heading font-semibold text-forest text-sm">
												{c.value}
											</p>
										</div>
									</a>
								);
							})}
						</div>

						{/* Hours */}
						<div className="bg-forest rounded-2xl px-7 py-6 text-white">
							<div className="flex items-center gap-2 mb-3">
								<MapPin
									size={16}
									className="text-gold"
									strokeWidth={1.5}
								/>
								<p className="font-heading font-bold text-sm">
									Horaires de service
								</p>
							</div>
							<p className="text-white/55 text-sm leading-relaxed">
								Du lundi au jeudi&ensp;·&ensp;11h30 – 14h00
								<br />
								Vendredi&ensp;·&ensp;selon événements
								<br />
								Suivez-nous sur Instagram pour les updates en
								temps réel.
							</p>
						</div>
					</motion.div>

					{/* Right — form */}
					<motion.div
						initial={{ opacity: 0, x: 30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, margin: "-60px" }}
						transition={{
							duration: 0.8,
							delay: 0.1,
							ease: [0.22, 1, 0.36, 1],
						}}
					>
						{sent ? (
							<motion.div
								className="h-full flex flex-col items-center justify-center text-center gap-5
                  bg-white rounded-3xl p-12 border border-black/5"
								initial={{ opacity: 0, scale: 0.9 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ duration: 0.5 }}
							>
								<CheckCircle
									size={48}
									className="text-forest"
									strokeWidth={1.5}
								/>
								<div>
									<h3 className="font-heading font-bold text-2xl text-forest mb-2">
										Message envoyé !
									</h3>
									<p className="text-forest/55 text-sm leading-relaxed max-w-xs mx-auto">
										Merci pour votre message. Nous vous
										répondrons dans les meilleurs délais.
									</p>
								</div>
							</motion.div>
						) : (
							<form
								onSubmit={handleSubmit}
								className="bg-white rounded-3xl p-8 sm:p-10 border border-black/5 space-y-5"
							>
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
									<div className="space-y-2">
										<label
											className="text-forest/60 text-xs font-medium tracking-wide uppercase"
											htmlFor="name"
										>
											Nom
										</label>
										<input
											id="name"
											name="name"
											type="text"
											required
											placeholder="Votre nom"
											value={form.name}
											onChange={handleChange}
											className={inputClass}
										/>
									</div>
									<div className="space-y-2">
										<label
											className="text-forest/60 text-xs font-medium tracking-wide uppercase"
											htmlFor="email"
										>
											Email
										</label>
										<input
											id="email"
											name="email"
											type="email"
											required
											placeholder="votre@email.fr"
											value={form.email}
											onChange={handleChange}
											className={inputClass}
										/>
									</div>
								</div>

								<div className="space-y-2">
									<label
										className="text-forest/60 text-xs font-medium tracking-wide uppercase"
										htmlFor="subject"
									>
										Objet
									</label>
									<select
										id="subject"
										name="subject"
										required
										value={form.subject}
										onChange={handleChange}
										className={inputClass}
									>
										<option value="" disabled>
											Sélectionner un objet
										</option>
										<option value="privatisation">
											Privatisation / Événement
										</option>
										<option value="partenariat">
											Partenariat
										</option>
										<option value="information">
											Demande d'information
										</option>
										<option value="autre">Autre</option>
									</select>
								</div>

								<div className="space-y-2">
									<label
										className="text-forest/60 text-xs font-medium tracking-wide uppercase"
										htmlFor="message"
									>
										Message
									</label>
									<textarea
										id="message"
										name="message"
										required
										rows={5}
										placeholder="Votre message..."
										value={form.message}
										onChange={handleChange}
										className={`${inputClass} resize-none`}
									/>
								</div>

								<button
									type="submit"
									disabled={loading}
									className="w-full flex items-center justify-center gap-3 bg-forest text-white
                    font-heading font-bold py-4 rounded-xl hover:bg-forest-light
                    transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]
                    disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-forest/20"
								>
									{loading ? (
										<span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
									) : (
										<>
											<Send size={16} />
											Envoyer le message
										</>
									)}
								</button>

								{error && (
									<p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-center">
										{error}
									</p>
								)}
							</form>
						)}
					</motion.div>
				</div>
			</div>
		</section>
	);
}
