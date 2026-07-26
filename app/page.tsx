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

export default function Home() {
	return (
		<>
			<LoadingScreen />
			<Navigation />
			<main>
				<Hero />
				<ScrollingBanner />
				<About />
				<Menu />
				<WhyUs />
				<Locations />
				<Gallery />
				<Reviews />
				<Contact />
			</main>
			<Footer />
		</>
	);
}
