"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/use-i18n";

/**
 * Hero — design-system agency surface.
 *   • Navy 135° gradient canvas `#0a192f → #112240 → #1e293b`
 *   • Dotted SVG pattern overlay (white 0.02 opacity, 60×60 grid)
 *   • Emoji rhythm chip ("🚀 Solutions IA sur mesure")
 *   • h1 on silver gradient headline (`.gradient-headline`)
 *   • Primary CTA with blue gradient + blue glow (`.btn-primary`)
 *   • Unicode `→` arrow (agency voice)
 */
export default function Hero() {
	const { t, locale } = useI18n();

	return (
		<section className="relative overflow-hidden pt-28 md:pt-36">
			{/* Agency hero canvas — navy 135° gradient */}
			<div
				className="pointer-events-none absolute inset-0 -z-10"
				style={{ background: "var(--grad-hero-navy)" }}
				aria-hidden="true"
			/>
			{/* Dotted overlay — the signature navy-gradient + dots pattern */}
			<div
				className="pointer-events-none absolute inset-0 -z-10 opacity-50"
				style={{
					backgroundImage:
						"url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
				}}
				aria-hidden="true"
			/>

			<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
				<div className="py-12 text-center md:py-20">
					{/* Emoji chip — agency rhythm marker */}
					<div className="mx-auto inline-flex items-center gap-2 rounded-full border border-ignite-blue-500/20 bg-ignite-blue-500/10 px-4 py-2 text-sm font-medium text-ignite-blue-300">
						🚀 <span>{t.hero.chip}</span>
					</div>

					{/* H1 — silver gradient headline */}
					<h1 className="gradient-headline animate-gradient mt-8 pb-5 text-5xl font-extrabold leading-[1.05] tracking-tighter md:text-6xl">
						{t.hero.title}
					</h1>

					{/* Subtitle */}
					<p className="mx-auto max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
						{t.hero.subtitle}
					</p>

					{/* CTAs */}
					<div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
						<Link
							href={`/${locale}#contact`}
							className="btn-primary group inline-flex items-center justify-center gap-1.5 rounded-lg px-7 py-3.5 text-sm font-semibold"
						>
							{t.hero.ctaPrimary}
							<ArrowRight
								size={14}
								className="transition-transform group-hover:translate-x-0.5"
								aria-hidden="true"
							/>
						</Link>
						<Link
							href={`/${locale}/realisations`}
							className="inline-flex items-center justify-center rounded-lg border-2 border-white/20 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition duration-200 hover:border-white/40 hover:bg-white/5"
						>
							{t.hero.ctaSecondary}
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
