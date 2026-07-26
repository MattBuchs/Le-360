import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
	subsets: ["latin"],
	variable: "--font-jakarta",
	weight: ["400", "500", "600", "700", "800"],
	display: "swap",
});

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
	display: "swap",
});

export const metadata: Metadata = {
	title: "Le 360 | Burgers Gourmets · Food Truck · Fait Maison",
	description:
		"Le 360, c'est l'art du burger gourmet en food truck. Smash burgers, pulled beef, frites maison et ingrédients locaux. Une expérience culinaire d'exception en Franche-Comté.",
	keywords: [
		"burger gourmet",
		"food truck",
		"smash burger",
		"Pontarlier",
		"Besançon",
		"Franche-Comté",
		"pulled beef",
		"frites maison",
	],
	openGraph: {
		title: "Le 360 | Burgers Gourmets · Food Truck",
		description: "Le burger qui vaut le détour.",
		type: "website",
		locale: "fr_FR",
	},
	twitter: {
		card: "summary_large_image",
		title: "Le 360 | Burgers Gourmets · Food Truck",
		description: "Le burger qui vaut le détour.",
	},
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="fr" className={`${plusJakarta.variable} ${inter.variable}`}>
			<body className="bg-beige font-body antialiased grain">
				{children}
			</body>
		</html>
	);
}
