"use client";

import Image from "next/image";
import { useI18n } from "@/lib/i18n/use-i18n";

const CLIENTS = [
	{ src: "/bnp_paribas.png", alt: "BNP Paribas" },
	{ src: "/sanofi.png", alt: "Sanofi" },
	{ src: "/deloitte.png", alt: "Deloitte" },
	{ src: "/brevo.png", alt: "Brevo" },
] as const;

/**
 * Clients — trust signal directly under the hero.
 *
 * Design-system rule (cf. `ignitionai-design-system/project/preview/
 * brand-clients.html`): "Client logos · full color · rendered on light
 * plate." The first iteration used `grayscale opacity-60` on a navy bg,
 * which made every coloured logo (BNP red, Brevo green, Deloitte black)
 * blend into the background. The design system landed on a single light
 * plate around the whole row, with the logos rendered in full colour.
 */
export default function Clients() {
	const { t } = useI18n();

	return (
		<section aria-labelledby="clients-title" className="py-12 md:py-16">
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<h2
					id="clients-title"
					className="text-center text-xs font-semibold uppercase tracking-[0.12em] text-slate-400"
				>
					{t.clients.eyebrow}
				</h2>

				{/* Light plate — slate-50, the design-system spec colour */}
				<div className="mx-auto mt-6 max-w-4xl rounded-xl bg-slate-50 px-6 py-6 shadow-lg shadow-black/30 ring-1 ring-white/5 md:px-8 md:py-7">
					<ul className="grid grid-cols-2 items-center gap-x-6 gap-y-5 sm:grid-cols-4">
						{CLIENTS.map((c) => (
							<li key={c.src} className="flex items-center justify-center">
								<Image
									src={c.src}
									alt={c.alt}
									width={160}
									height={52}
									className="h-9 w-auto object-contain transition-transform duration-200 hover:scale-105 md:h-11"
								/>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
