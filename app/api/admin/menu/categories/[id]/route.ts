import { prisma } from "@/lib/prisma";
import { type NextRequest, NextResponse } from "next/server";

export async function PUT(
	req: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await params;
		const body = await req.json();
		const { name, emoji, slug, position, isActive } = body ?? {};

		const data = await prisma.menuCategory.update({
			where: { id },
			data: {
				name: name?.trim().slice(0, 100),
				emoji: emoji?.trim().slice(0, 10) || null,
				slug: slug
					?.trim()
					.toLowerCase()
					.replace(/\s+/g, "-")
					.slice(0, 100),
				position: Number(position) || 0,
				isActive: Boolean(isActive),
			},
		});
		return NextResponse.json(data);
	} catch (err) {
		console.error("[admin/menu/categories/:id] PUT:", err);
		return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
	}
}
