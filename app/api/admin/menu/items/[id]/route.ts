import { prisma } from "@/lib/prisma";
import { type NextRequest, NextResponse } from "next/server";

export async function PUT(
	req: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await params;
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

		const data = await prisma.menuItem.update({
			where: { id },
			data: {
				categoryId,
				name: name?.trim().slice(0, 200),
				description: description?.trim().slice(0, 1000) || null,
				price: price?.trim().slice(0, 20),
				imageUrl: imageUrl?.trim() || null,
				badge: badge?.trim().slice(0, 50) || null,
				position: Number(position) || 0,
				isActive: Boolean(isActive),
			},
		});
		return NextResponse.json(data);
	} catch (err) {
		console.error("[admin/menu/items/:id] PUT:", err);
		return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
	}
}
