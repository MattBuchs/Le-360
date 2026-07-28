import { prisma } from "@/lib/prisma";
import { type NextRequest, NextResponse } from "next/server";

export async function PATCH(
	req: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await params;
		const { isRead } = await req.json();
		const data = await prisma.contactMessage.update({
			where: { id },
			data: { isRead: Boolean(isRead) },
		});
		return NextResponse.json(data);
	} catch (err) {
		console.error("[admin/messages/:id] PATCH:", err);
		return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
	}
}

export async function DELETE(
	_req: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await params;
		await prisma.contactMessage.delete({ where: { id } });
		return NextResponse.json({ success: true });
	} catch (err) {
		console.error("[admin/messages/:id] DELETE:", err);
		return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
	}
}
