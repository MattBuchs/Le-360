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
			city,
			locationName,
			address,
			lat,
			lng,
			openTime,
			closeTime,
			isActive,
			notes,
		} = body ?? {};

		const data = await prisma.schedule.update({
			where: { id },
			data: {
				city: city?.trim() || null,
				locationName: locationName?.trim() || null,
				address: address?.trim() || null,
				lat: lat !== undefined && lat !== "" ? Number(lat) : null,
				lng: lng !== undefined && lng !== "" ? Number(lng) : null,
				openTime: openTime || null,
				closeTime: closeTime || null,
				isActive: Boolean(isActive),
				notes: notes?.trim() || null,
			},
		});
		return NextResponse.json(data);
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err);
		const stack = err instanceof Error ? err.stack : undefined;
		console.error("[admin/schedule/:id] PUT error:", message, stack);
		return NextResponse.json(
			{ error: "Erreur serveur", details: message },
			{ status: 500 },
		);
	}
}

export async function DELETE(
	req: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await params;
		const data = await prisma.schedule.delete({
			where: { id },
		});
		return NextResponse.json(data);
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err);
		const stack = err instanceof Error ? err.stack : undefined;
		console.error("[admin/schedule/:id] DELETE error:", message, stack);
		return NextResponse.json(
			{ error: "Erreur serveur", details: message },
			{ status: 500 },
		);
	}
}
