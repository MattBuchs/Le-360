import { prisma } from "@/lib/prisma";
import { type NextRequest, NextResponse } from "next/server";

export async function GET() {
	try {
		const data = await prisma.schedule.findMany({
			orderBy: { dayOfWeek: "asc" },
		});
		return NextResponse.json(data);
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err);
		const stack = err instanceof Error ? err.stack : undefined;
		console.error("[admin/schedule] GET error:", message, stack);
		return NextResponse.json(
			{ error: "Erreur serveur", details: message },
			{ status: 500 },
		);
	}
}

export async function POST(req: NextRequest) {
	try {
		const body = await req.json();
		const {
			dayOfWeek,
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

		if (typeof dayOfWeek !== "number" || dayOfWeek < 0 || dayOfWeek > 6) {
			return NextResponse.json(
				{ error: "dayOfWeek invalide (0-6)" },
				{ status: 400 },
			);
		}

		const data = await prisma.schedule.create({
			data: {
				dayOfWeek,
				city: city?.trim() || null,
				locationName: locationName?.trim() || null,
				address: address?.trim() || null,
				lat: lat !== undefined && lat !== "" ? Number(lat) : null,
				lng: lng !== undefined && lng !== "" ? Number(lng) : null,
				openTime: openTime || null,
				closeTime: closeTime || null,
				isActive: isActive ?? true,
				notes: notes?.trim() || null,
			},
		});
		return NextResponse.json(data, { status: 201 });
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err);
		const stack = err instanceof Error ? err.stack : undefined;
		console.error("[admin/schedule] POST error:", message, stack);
		return NextResponse.json(
			{ error: "Erreur serveur", details: message },
			{ status: 500 },
		);
	}
}
