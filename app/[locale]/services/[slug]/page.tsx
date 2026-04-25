import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import PageIllustration from "@/components/page-illustration";
import { messages, type Locale } from "@/lib/i18n/messages";

type ServiceKey = "rag" | "chatbots" | "llm" | "agents";
const LOCALES: Locale[] = ["fr", "en"];

const SLUG_TO_KEY: Record<string, ServiceKey> = {
	rag: "rag",
	"agents-conversationnels": "chatbots",
	llm: "llm",
	"agents-autonomes": "agents",
};

const SITE_URL = "https://ignitionai.fr";

export function generateStaticParams() {
	const slugs = Object.keys(SLUG_TO_KEY);
	return LOCALES.flatMap((locale) =>
		slugs.map((slug) => ({ locale, slug })),
	);
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
	const { locale, slug } = await params;
	if (!LOCALES.includes(locale as Locale) || !SLUG_TO_KEY[slug]) return {};
	const key = SLUG_TO_KEY[slug];
	const t = messages[locale as Locale];
	const svc = t.services[key];
	const canonical = `/${locale}/services/${slug}`;
	return {
		title: svc.title,
		description: svc.description,
		alternates: {
			canonical,
			languages: Object.fromEntries(
				LOCALES.map((l) => [
					l === "fr" ? "fr-FR" : "en-US",
					`/${l}/services/${slug}`,
				]),
			),
		},
		openGraph: {
			title: `${svc.title} · IgnitionAI`,
			description: svc.description,
			url: `${SITE_URL}${canonical}`,
			type: "article",
		},
	};
}

export default async function ServicePage({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>;
}) {
	const { locale, slug } = await params;
	if (!LOCALES.includes(locale as Locale) || !SLUG_TO_KEY[slug]) {
		notFound();
	}
	const key = SLUG_TO_KEY[slug];
	const t = messages[locale as Locale];
	const svc = t.services[key];

	const serviceSchema = {
		"@context": "https://schema.org",
		"@type": "Service",
		name: svc.title,
		description: svc.description,
		provider: {
			"@type": "Organization",
			name: "IgnitionAI",
			url: SITE_URL,
		},
		serviceType: svc.title,
		areaServed: ["FR", "EU"],
		url: `${SITE_URL}/${locale}/services/${slug}`,
	};

	return (
		<>
			<Header />
			<main className="relative overflow-hidden pb-20 pt-28 md:pt-36">
				<PageIllustration />

				<article className="mx-auto max-w-4xl px-4 sm:px-6">
					{/* Breadcrumb */}
					<nav
						aria-label="Breadcrumb"
						className="mb-6 text-xs text-text-subtle"
					>
						<Link href={`/${locale}`} className="hover:text-ignite-blue-400">
							{t.breadcrumb.home}
						</Link>
						<span className="mx-2">/</span>
						<Link href={`/${locale}#services`} className="hover:text-ignite-blue-400">
							{t.services.eyebrow}
						</Link>
						<span className="mx-2">/</span>
						<span className="text-text-muted">{svc.title}</span>
					</nav>

					{/* H1 */}
					<h1 className="animate-gradient bg-[linear-gradient(to_right,var(--color-text-primary),var(--color-ignite-blue-200),var(--color-text-primary),var(--color-amber-400),var(--color-text-primary))] bg-[length:200%_auto] bg-clip-text pb-4 font-display text-4xl font-semibold text-transparent md:text-5xl">
						{svc.title}
					</h1>
					<p className="max-w-3xl text-lg text-text-muted md:text-xl">
						{svc.description}
					</p>

					{/* Overview */}
					<section className="mt-12">
						<h2 className="mb-3 font-display text-2xl font-semibold text-text-primary">
							{t.serviceDetails.overview}
						</h2>
						<p className="leading-relaxed text-text-muted">
							{svc.longDescription}
						</p>
					</section>

					{/* Features */}
					<section className="mt-12">
						<h2 className="mb-6 font-display text-2xl font-semibold text-text-primary">
							{t.serviceDetails.features}
						</h2>
						<ul className="grid gap-3 md:grid-cols-2">
							{svc.features.map((f) => (
								<li
									key={f}
									className="flex items-start gap-3 rounded-lg border border-surface-3/60 bg-surface-1 p-4 text-sm text-text-muted"
								>
									<span
										className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-ignite-blue-500"
										aria-hidden="true"
									/>
									{f}
								</li>
							))}
						</ul>
					</section>

					{/* Use cases */}
					<section className="mt-12">
						<h2 className="mb-6 font-display text-2xl font-semibold text-text-primary">
							{t.serviceDetails.useCases}
						</h2>
						<ul className="space-y-3">
							{svc.useCases.map((u) => (
								<li
									key={u}
									className="flex items-start gap-3 text-sm text-text-muted"
								>
									<ArrowRight
										size={16}
										className="mt-0.5 shrink-0 text-ignite-blue-400"
										aria-hidden="true"
									/>
									{u}
								</li>
							))}
						</ul>
					</section>

					{/* Technologies */}
					<section className="mt-12">
						<h2 className="mb-6 font-display text-2xl font-semibold text-text-primary">
							{t.serviceDetails.technologies}
						</h2>
						<ul className="flex flex-wrap gap-2">
							{svc.technologies.map((tech) => (
								<li
									key={tech}
									className="rounded-full border border-surface-3/60 bg-surface-1 px-3 py-1 text-xs text-text-muted"
								>
									{tech}
								</li>
							))}
						</ul>
					</section>

					{/* Benefits */}
					<section className="mt-12">
						<h2 className="mb-6 font-display text-2xl font-semibold text-text-primary">
							{t.services.labels.measuredBenefits}
						</h2>
						<ul className="grid gap-3 md:grid-cols-2">
							{svc.benefits.map((b) => (
								<li
									key={b}
									className="rounded-lg border border-ignite-blue-500/20 bg-ignite-blue-500/5 p-4 text-sm text-text-primary"
								>
									{b}
								</li>
							))}
						</ul>
					</section>

					{/* CTA */}
					<section className="mt-16 rounded-2xl border border-surface-3/60 bg-surface-1 p-8 text-center">
						<h2 className="mb-3 font-display text-2xl font-semibold text-text-primary">
							{t.serviceDetails.cta.title}
						</h2>
						<p className="mx-auto mb-6 max-w-xl text-text-muted">
							{t.serviceDetails.cta.description}
						</p>
						<Link
							href={`/${locale}#contact`}
							className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-t from-ignite-blue-600 to-ignite-blue-500 px-5 py-3 text-sm font-medium text-white transition hover:from-ignite-blue-700 hover:to-ignite-blue-600"
						>
							{t.serviceDetails.cta.button}
							<ArrowRight size={14} />
						</Link>
					</section>
				</article>
			</main>
			<Footer />

			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD.
				dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
			/>
		</>
	);
}
