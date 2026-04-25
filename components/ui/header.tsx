"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n/use-i18n";
import Logo from "./logo";
import MobileMenu from "./mobile-menu";
import LanguageToggle from "@/components/language-toggle";

/**
 * Sticky pill-shaped header inspired by Open PRO.
 * - Links use localized prefixes (/fr/... or /en/...).
 * - Primary CTA scrolls to #contact on the home page.
 */
export default function Header() {
	const { t, locale } = useI18n();
	const p = (path: string) => `/${locale}${path}`;

	const navItems = [
		{ href: `${p("")}#services`, label: t.nav.services },
		{ href: p("/realisations"), label: t.nav.caseStudies },
		{ href: p("/a-propos"), label: t.nav.about },
		{ href: p("/blog"), label: t.nav.blog },
	];

	const ctaLabel = t.nav.getStarted;

	return (
		<header className="fixed inset-x-0 top-0 z-50 mt-2 w-full md:mt-5">
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="relative flex h-14 items-center justify-between gap-3 rounded-2xl border border-surface-3/60 bg-surface-1/80 px-3 backdrop-blur-md">
					{/* Branding */}
					<div className="flex flex-1 items-center">
						<Logo />
					</div>

					{/* Desktop nav */}
					<nav className="hidden md:flex md:grow">
						<ul className="flex grow flex-wrap items-center justify-center gap-4 text-sm lg:gap-8">
							{navItems.map((it) => (
								<li key={it.href}>
									<Link
										href={it.href}
										className="flex items-center px-2 py-1 text-text-muted transition hover:text-ignite-blue-400 lg:px-3"
									>
										{it.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					{/* Actions */}
					<ul className="hidden flex-1 items-center justify-end gap-3 md:flex">
						<li>
							<LanguageToggle />
						</li>
						<li>
							<Link
								href={`${p("")}#contact`}
								className="btn-sm rounded-lg border border-ignite-blue-500/30 bg-gradient-to-t from-ignite-blue-600 to-ignite-blue-500 px-3 py-1.5 text-xs font-medium text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] transition hover:from-ignite-blue-700 hover:to-ignite-blue-600"
							>
								{ctaLabel}
							</Link>
						</li>
					</ul>

					<MobileMenu />
				</div>
			</div>
		</header>
	);
}
