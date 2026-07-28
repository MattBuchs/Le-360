import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import LoadingScreen from "@/components/LoadingScreen";
import Locations from "@/components/Locations";
import Menu from "@/components/Menu";
import Navigation from "@/components/Navigation";
import Reviews from "@/components/Reviews";
import ScrollingBanner from "@/components/ScrollingBanner";
import WhyUs from "@/components/WhyUs";
import { prisma } from "@/lib/prisma";
import type { MenuCategory, MenuItem, ScheduleDay } from "@/lib/types";

async function fetchMenuData(): Promise<{
	categories: MenuCategory[];
	items: MenuItem[];
}> {
	try {
		const [categories, items] = await Promise.all([
			prisma.menuCategory.findMany({
				where: { isActive: true },
				orderBy: { position: "asc" },
			}),
			prisma.menuItem.findMany({
				where: { isActive: true },
				orderBy: { position: "asc" },
			}),
		]);
		return { categories, items };
	} catch {
		return { categories: [], items: [] };
	}
}

async function fetchSchedule(): Promise<ScheduleDay[]> {
	try {
		return await prisma.schedule.findMany({
			where: { isActive: true },
			orderBy: { dayOfWeek: "asc" },
		});
	} catch {
		return [];
	}
}

export default async function Home() {
	const [menuData, schedule] = await Promise.all([
		fetchMenuData(),
		fetchSchedule(),
	]);

	return (
		<>
			<LoadingScreen />
			<Navigation />
			<main>
				<Hero />
				<ScrollingBanner />
				<About />
				<Menu
					dbCategories={menuData.categories}
					dbItems={menuData.items}
				/>
				<WhyUs />
				<Locations dbSchedule={schedule} />
				<Gallery />
				<Reviews />
				<Contact />
			</main>
			<Footer />
		</>
	);
}
