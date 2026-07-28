import { prisma } from "@/lib/prisma";
import { type NextRequest, NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
	try {
		const body = await req.json();
		const { name, email, subject, message } = body ?? {};

		if (!name?.trim() || !email?.trim() || !message?.trim()) {
			return NextResponse.json(
				{ error: "Champs requis manquants." },
				{ status: 400 },
			);
		}
		if (!EMAIL_RE.test(email)) {
			return NextResponse.json(
				{ error: "Email invalide." },
				{ status: 400 },
			);
		}

		const payload = {
			name: String(name).trim().slice(0, 200),
			email: String(email).trim().toLowerCase().slice(0, 200),
			subject: subject ? String(subject).trim().slice(0, 100) : null,
			message: String(message).trim().slice(0, 5000),
		};

		await prisma.contactMessage.create({ data: payload });

		// Discord webhook (fire-and-forget)
		const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
		if (webhookUrl) {
			fetch(webhookUrl, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					embeds: [
						{
							title: "📬 Nouveau message — Le 360",
							color: 0xc8a75a,
							fields: [
								{
									name: "Nom",
									value: payload.name,
									inline: true,
								},
								{
									name: "Email",
									value: payload.email,
									inline: true,
								},
								{
									name: "Objet",
									value: payload.subject ?? "(non précisé)",
									inline: false,
								},
								{
									name: "Message",
									value: payload.message.slice(0, 1000),
									inline: false,
								},
							],
							timestamp: new Date().toISOString(),
							footer: { text: "Le 360 — Admin" },
						},
					],
				}),
			}).catch(() => {});
		}

		return NextResponse.json({ success: true }, { status: 201 });
	} catch (err) {
		console.error("[contact] POST:", err);
		return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
	}
}
