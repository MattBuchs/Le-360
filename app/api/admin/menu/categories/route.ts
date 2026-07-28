import { prisma } from "@/lib/prisma";
import { type NextRequest, NextResponse } from "next/server";

export async function GET() {
	try {
		const data = await prisma.menuCategory.findMany({
			orderBy: { position: "asc" },
		});
		return NextResponse.json(data);
	} catch (err) {
		console.error("[admin/menu/categories] GET:", err);
		return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
	}
}

export async function POST(req: NextRequest) {
	try {
		const body = await req.json();
		const { name, emoji, slug, position, isActive } = body ?? {};

		if (!name?.trim() || !slug?.trim()) {
			return NextResponse.json(
				{ error: "name et slug requis" },
				{ status: 400 },
			);
		}

		const data = await prisma.menuCategory.create({
			data: {
				name: name.trim().slice(0, 100),
				emoji: emoji?.trim().slice(0, 10) || null,
				slug: slug
					.trim()
					.toLowerCase()
					.replace(/\s+/g, "-")
					.slice(0, 100),
				position: Number(position) || 0,
				isActive: isActive ?? true,
			},
		});
		return NextResponse.json(data, { status: 201 });
	} catch (err) {
		console.error("[admin/menu/categories] POST:", err);
		return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
	}
}
