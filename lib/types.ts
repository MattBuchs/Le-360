// Prisma-aligned types (camelCase, matching ORM output)

export type ScheduleDay = {
	id: string;
	dayOfWeek: number; // 0=Mon, 1=Tue, 2=Wed, 3=Thu, 4=Fri, 5=Sat, 6=Sun
	city: string | null;
	locationName: string | null;
	address: string | null;
	lat: number | null;
	lng: number | null;
	openTime: string | null;
	closeTime: string | null;
	isActive: boolean;
	notes: string | null;
	createdAt: Date | string;
	updatedAt: Date | string;
};

export type ContactMessage = {
	id: string;
	name: string;
	email: string;
	subject: string | null;
	message: string;
	isRead: boolean;
	createdAt: Date | string;
};

export type MenuCategory = {
	id: string;
	name: string;
	emoji: string | null;
	slug: string;
	position: number;
	isActive: boolean;
	createdAt: Date | string;
	updatedAt: Date | string;
};

export type MenuItem = {
	id: string;
	categoryId: string;
	name: string;
	description: string | null;
	price: string;
	imageUrl: string | null;
	badge: string | null;
	position: number;
	isActive: boolean;
	createdAt: Date | string;
	updatedAt: Date | string;
};

export const DAY_LABELS: Record<number, string> = {
	0: "Lundi",
	1: "Mardi",
	2: "Mercredi",
	3: "Jeudi",
	4: "Vendredi",
	5: "Samedi",
	6: "Dimanche",
};
