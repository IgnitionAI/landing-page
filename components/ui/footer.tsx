"use client";

import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { useI18n } from "@/lib/i18n/use-i18n";
import { SUPPORT_EMAIL } from "@/lib/i18n/messages";
import Logo from "./logo";

/**
 * Footer — every label flows through the i18n catalogue.
 * Service link labels are sourced from `t.services.<key>.title` so the
 * footer stays in sync with the cards / dedicated pages automatically.
 */
export default function Footer() {
	const { t, locale } = useI18n();
	const p = (path: string) => `/${locale}${path}`;

	const columns: Array<{
		title: string;
		links: Array<{ label: string; href: string; external?: boolean }>;
	}> = [
		{
			title: t.footer.titles.services,
			links: [
				{ label: t.services.rag.title, href: p("/services/rag") },
				{
					label: t.services.chatbots.title,
					href: p("/services/agents-conversationnels"),
				},
				{ label: t.services.llm.title, href: p("/services/llm") },
				{
					label: t.services.agents.title,
					href: p("/services/agents-autonomes"),
				},
			],
		},
		{
			title: t.footer.titles.company,
			links: [
				{ label: t.nav.about, href: p("/a-propos") },
				{ label: t.nav.caseStudies, href: p("/realisations") },
				{ label: t.nav.blog, href: p("/blog") },
				{ label: t.nav.contact, href: p("/contact") },
			],
		},
		{
			title: t.footer.titles.products,
			links: [
				// Product titles come from blog articles — single source of truth.
				...t.blog.articles.slice(0, 4).map((a) => ({
					label: a.title,
					href: p(`/blog/${a.slug}`),
				})),
			],
		},
	];

	return (
		<footer className="border-t border-surface-3/60 bg-surface-0 text-text-muted">
			<div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
				<div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
					{/* Brand block */}
					<div className="lg:col-span-2">
						<Logo />
						<p className="mt-4 max-w-xs text-sm leading-relaxed">{t.footer.tagline}</p>
						<a
							href={`mailto:${SUPPORT_EMAIL}`}
							className="mt-4 inline-flex items-center gap-2 text-sm text-text-muted transition hover:text-ignite-blue-400"
						>
							<Mail size={16} />
							{t.nav.contact}
						</a>
					</div>

					{columns.map((col) => (
						<div key={col.title}>
							<h4 className="mb-4 font-display text-sm font-semibold text-text-primary">
								{col.title}
							</h4>
							<ul className="space-y-2 text-sm">
								{col.links.map((l) =>
									l.external ? (
										<li key={l.href}>
											<a
												href={l.href}
												target="_blank"
												rel="noopener noreferrer"
												className="transition hover:text-ignite-blue-400"
											>
												{l.label}
											</a>
										</li>
									) : (
										<li key={l.href}>
											<Link
												href={l.href}
												className="transition hover:text-ignite-blue-400"
											>
												{l.label}
											</Link>
										</li>
									),
								)}
							</ul>
						</div>
					))}
				</div>

				{/* Bottom bar */}
				<div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-surface-3/60 pt-8 text-xs text-text-subtle sm:flex-row">
					<p>
						© {new Date().getFullYear()} IgnitionAI — {t.footer.copyright}
					</p>
					<div className="flex items-center gap-4">
						<a
							href="https://www.pappers.fr/entreprise/laimeche-salim-838691459"
							target="_blank"
							rel="noopener noreferrer"
							className="transition hover:text-ignite-blue-400"
						>
							SIREN · 838 691 459
						</a>
						<a
							href="https://www.github.com/IgnitionAI"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="GitHub"
							className="transition hover:text-ignite-blue-400"
						>
							<Github size={16} />
						</a>
						<a
							href="https://www.linkedin.com/company/ignitionai"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="LinkedIn"
							className="transition hover:text-ignite-blue-400"
						>
							<Linkedin size={16} />
						</a>
					</div>
				</div>
			</div>
		</footer>
	);
}
