import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client";

function createPrismaClient(): PrismaClient {
	const connectionString = process.env.DIRECT_URL ?? process.env.DATABASE_URL;
	if (!connectionString) {
		// Lazy proxy: throws a clear error on first use so build doesn't fail
		// when DATABASE_URL isn't configured yet
		return new Proxy({} as PrismaClient, {
			get() {
				throw new Error(
					"DATABASE_URL or DIRECT_URL is not set. Add it to your .env.local file.\n" +
						"See .env.example for the expected format.",
				);
			},
		});
	}
	// Pass schema as second argument — the pg driver doesn't read it from the URL
	const adapter = new PrismaPg({ connectionString }, { schema: "le360" });
	return new PrismaClient({ adapter });
}

// Singleton — prevents multiple Prisma Client instances during hot-reload in development
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma: PrismaClient =
	globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
