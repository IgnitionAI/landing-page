import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import PageIllustration from "@/components/page-illustration";

import Hero from "@/components/hero";
import Clients from "@/components/clients";
import Services from "@/components/services";
import Benefits from "@/components/benefits";
import Testimonials from "@/components/testimonials";
import Process from "@/components/process";
import Faqs from "@/components/faqs";
import Cta from "@/components/cta";

/**
 * Home — open-pro inspired composition.
 * Section order follows RESTRUCTURE-PLAN.md §2.1.
 */
export default function HomePage() {
	return (
		<>
			<Header />
			<main className="relative overflow-hidden">
				<PageIllustration />
				<Hero />
				<Clients />
				<Services />
				<Benefits />
				<Testimonials />
				<Process />
				<Faqs />
				<Cta />
			</main>
			<Footer />
		</>
	);
}
