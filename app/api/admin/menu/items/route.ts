import { prisma } from "@/lib/prisma";
import { type NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
	try {
		const categoryId = req.nextUrl.searchParams.get("categoryId");
		const data = await prisma.menuItem.findMany({
			where: categoryId ? { categoryId } : undefined,
			orderBy: { position: "asc" },
		});
		return NextResponse.json(data);
	} catch (err) {
		console.error("[admin/menu/items] GET:", err);
		return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
	}
}

export async function POST(req: NextRequest) {
	try {
		const body = await req.json();
		const {
			categoryId,
			name,
			description,
			price,
			imageUrl,
			badge,
			position,
			isActive,
		} = body ?? {};

		if (!categoryId || !name?.trim() || !price?.trim()) {
			return NextResponse.json(
				{ error: "categoryId, name et price sont requis" },
				{ status: 400 },
			);
		}

		const data = await prisma.menuItem.create({
			data: {
				categoryId,
				name: name.trim().slice(0, 200),
				description: description?.trim().slice(0, 1000) || null,
				price: price.trim().slice(0, 20),
				imageUrl: imageUrl?.trim() || null,
				badge: badge?.trim().slice(0, 50) || null,
				position: Number(position) || 0,
				isActive: isActive ?? true,
			},
		});
		return NextResponse.json(data, { status: 201 });
	} catch (err) {
		console.error("[admin/menu/items] POST:", err);
		return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
	}
}
