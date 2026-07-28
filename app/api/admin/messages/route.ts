import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
	try {
		const data = await prisma.contactMessage.findMany({
			orderBy: { createdAt: "desc" },
		});
		return NextResponse.json(data);
	} catch (err) {
		console.error("[admin/messages] GET:", err);
		return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
	}
}
