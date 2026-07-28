"use client";

import { Eye, EyeOff, LogIn } from "lucide-react";
import { signIn } from "next-auth/react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function LoginForm() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [show, setShow] = useState(false);
	const [error, setError] = useState(
		searchParams.get("error") ? "Email ou mot de passe incorrect." : "",
	);
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError("");

		const result = await signIn("credentials", {
			email: email.trim(),
			password,
			redirect: false,
		});

		if (result?.error) {
			setError("Email ou mot de passe incorrect.");
			setLoading(false);
		} else {
			router.push("/admin/dashboard");
			router.refresh();
		}
	};

	const inputClass =
		"w-full bg-white border border-black/10 rounded-xl px-4 py-3.5 text-forest text-sm " +
		"placeholder:text-forest/35 focus:outline-none focus:ring-2 focus:ring-gold/40 " +
		"focus:border-gold/40 transition-all duration-200";

	return (
		<div className="min-h-screen bg-beige flex items-center justify-center px-4">
			<div className="w-full max-w-sm">
				{/* Logo */}
				<div className="flex flex-col items-center mb-10">
					<div className="relative w-16 h-16 mb-5">
						<Image
							src="/logo.png"
							alt="Le 360"
							fill
							className="object-contain"
						/>
					</div>
					<h1 className="font-heading font-extrabold text-2xl text-forest">
						Administration
					</h1>
					<p className="text-forest/45 text-sm mt-1">
						Le 360 · Espace privé
					</p>
				</div>

				{/* Card */}
				<div className="bg-white rounded-2xl p-8 shadow-xl shadow-black/5 border border-black/5">
					<form
						onSubmit={handleSubmit}
						className="space-y-5"
						noValidate
					>
						{/* Email */}
						<div className="space-y-1.5">
							<label className="text-forest/60 text-xs font-medium tracking-wide uppercase">
								Email
							</label>
							<input
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								required
								autoComplete="email"
								placeholder="admin@le360burger.fr"
								className={inputClass}
							/>
						</div>

						{/* Password */}
						<div className="space-y-1.5">
							<label className="text-forest/60 text-xs font-medium tracking-wide uppercase">
								Mot de passe
							</label>
							<div className="relative">
								<input
									type={show ? "text" : "password"}
									value={password}
									onChange={(e) =>
										setPassword(e.target.value)
									}
									required
									autoComplete="current-password"
									placeholder="••••••••••••"
									className={`${inputClass} pr-12`}
								/>
								<button
									type="button"
									onClick={() => setShow((v) => !v)}
									className="absolute right-4 top-1/2 -translate-y-1/2 text-forest/35
                    hover:text-forest/60 transition-colors"
									aria-label={show ? "Masquer" : "Afficher"}
								>
									{show ? (
										<EyeOff size={16} />
									) : (
										<Eye size={16} />
									)}
								</button>
							</div>
						</div>

						{/* Error */}
						{error && (
							<p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
								{error}
							</p>
						)}

						{/* Submit */}
						<button
							type="submit"
							disabled={loading}
							className="w-full flex items-center justify-center gap-2.5 bg-forest text-white
                font-heading font-bold py-3.5 rounded-xl hover:bg-forest-light
                transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]
                disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-forest/20 mt-2"
						>
							{loading ? (
								<span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
							) : (
								<>
									<LogIn size={16} />
									Se connecter
								</>
							)}
						</button>
					</form>
				</div>

				<p className="text-center text-forest/25 text-xs mt-6">
					Accès réservé · Le 360
				</p>
			</div>
		</div>
	);
}

export default function AdminLogin() {
	return (
		<Suspense>
			<LoginForm />
		</Suspense>
	);
}
