import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import PageIllustration from "@/components/page-illustration";
import { messages, type Locale } from "@/lib/i18n/messages";

const LOCALES: Locale[] = ["fr", "en"];
const SITE_URL = "https://ignitionai.fr";

/**
 * Maps a service URL slug to the matching `t.services.<key>` block so we can
 * render full localised service titles in the "see the service" CTAs.
 */
const SLUG_TO_SERVICE_KEY = {
	rag: "rag",
	"agents-conversationnels": "chatbots",
	llm: "llm",
	"agents-autonomes": "agents",
} as const;
type ServiceSlug = keyof typeof SLUG_TO_SERVICE_KEY;

export function generateStaticParams() {
	return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	if (!LOCALES.includes(locale as Locale)) return {};
	const t = messages[locale as Locale];
	const canonical = `/${locale}/realisations`;
	return {
		title: t.realisations.title,
		description: t.realisations.subtitle,
		alternates: {
			canonical,
			languages: Object.fromEntries(
				LOCALES.map((l) => [
					l === "fr" ? "fr-FR" : "en-US",
					`/${l}/realisations`,
				]),
			),
		},
		openGraph: {
			title: `${t.realisations.title} · IgnitionAI`,
			description: t.realisations.subtitle,
			url: `${SITE_URL}${canonical}`,
			type: "article",
		},
	};
}

export default async function RealisationsPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	if (!LOCALES.includes(locale as Locale)) notFound();
	const t = messages[locale as Locale];

	return (
		<>
			<Header />
			<main className="relative overflow-hidden pb-20 pt-28 md:pt-36">
				<PageIllustration />

				<div className="mx-auto max-w-6xl px-4 sm:px-6">
					{/* Header */}
					<div className="mx-auto max-w-3xl text-center">
						<h1 className="animate-gradient bg-[linear-gradient(to_right,var(--color-text-primary),var(--color-ignite-blue-200),var(--color-text-primary),var(--color-amber-400),var(--color-text-primary))] bg-[length:200%_auto] bg-clip-text pb-4 font-display text-4xl font-semibold text-transparent md:text-5xl">
							{t.realisations.title}
						</h1>
						<p className="text-lg text-text-muted md:text-xl">
							{t.realisations.subtitle}
						</p>
					</div>

					<p className="mx-auto mt-10 max-w-3xl rounded-2xl border border-surface-3/60 bg-surface-1 p-6 text-center text-sm text-text-muted">
						{t.realisations.intro}
					</p>

					{/* Case studies */}
					<ul className="mt-16 space-y-10">
						{t.realisations.items.map((cs, i) => (
							<li
								key={i}
								className="grid gap-6 rounded-2xl border border-surface-3/60 bg-surface-1 p-6 md:grid-cols-3 md:gap-8 md:p-8"
							>
								{/* Left column: client + sector + metrics */}
								<div className="md:col-span-1">
									<div className="mb-1 text-xs uppercase tracking-wider text-ignite-blue-400">
										{cs.sector}
									</div>
									<div className="mb-4 font-display text-base font-semibold text-text-primary">
										{cs.client === "anonymised" || cs.client === "anonymisé" ? (
											<span className="italic text-text-muted">
												{t.realisations.labels.anonymised}
											</span>
										) : (
											cs.client
										)}
									</div>
									<ul className="space-y-3">
										{cs.metrics.map((m) => (
											<li key={m.label}>
												<div className="font-display text-3xl font-semibold text-ignite-blue-400">
													{m.value}
												</div>
												<div className="text-xs text-text-muted">{m.label}</div>
											</li>
										))}
									</ul>
								</div>

								{/* Right column: challenge + solution + stack */}
								<div className="md:col-span-2">
									<div className="mb-4">
										<h3 className="mb-2 font-display text-sm font-semibold uppercase tracking-wider text-text-subtle">
											{t.realisations.labels.challenge}
										</h3>
										<p className="text-sm leading-relaxed text-text-muted">
											{cs.challenge}
										</p>
									</div>
									<div className="mb-4">
										<h3 className="mb-2 font-display text-sm font-semibold uppercase tracking-wider text-text-subtle">
											{t.realisations.labels.solution}
										</h3>
										<p className="text-sm leading-relaxed text-text-muted">
											{cs.solution}
										</p>
									</div>
									<div className="mb-4">
										<h3 className="mb-2 font-display text-sm font-semibold uppercase tracking-wider text-text-subtle">
											{t.realisations.labels.stack}
										</h3>
										<ul className="flex flex-wrap gap-2">
											{cs.stack.map((s) => (
												<li
													key={s}
													className="rounded-full border border-surface-3/60 bg-surface-2 px-2.5 py-0.5 text-xs text-text-muted"
												>
													{s}
												</li>
											))}
										</ul>
									</div>
									<Link
										href={`/${locale}/services/${cs.serviceSlug}`}
										className="inline-flex items-center gap-1 text-sm font-medium text-ignite-blue-400 transition hover:gap-2"
									>
										{`${t.actions.seeService} ${
											t.services[
												SLUG_TO_SERVICE_KEY[cs.serviceSlug as ServiceSlug]
											].title
										}`}
										<ArrowRight size={14} />
									</Link>
								</div>
							</li>
						))}
					</ul>

					{/* CTA */}
					<div className="mt-16 rounded-2xl border border-ignite-blue-500/20 bg-ignite-blue-500/5 p-8 text-center md:p-12">
						<h2 className="mb-3 font-display text-2xl font-semibold text-text-primary md:text-3xl">
							{t.realisations.cta.title}
						</h2>
						<p className="mx-auto mb-6 max-w-xl text-text-muted">
							{t.realisations.cta.description}
						</p>
						<Link
							href={`/${locale}/contact`}
							className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-t from-ignite-blue-600 to-ignite-blue-500 px-5 py-3 text-sm font-medium text-white transition hover:from-ignite-blue-700 hover:to-ignite-blue-600"
						>
							{t.realisations.cta.button}
							<ArrowRight size={14} />
						</Link>
					</div>
				</div>
			</main>
			<Footer />
		</>
	);
}
