import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Target, Lightbulb, Rocket } from "lucide-react";

import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import PageIllustration from "@/components/page-illustration";
import { messages, type Locale } from "@/lib/i18n/messages";

const LOCALES: Locale[] = ["fr", "en"];
const SITE_URL = "https://ignitionai.fr";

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
	const canonical = `/${locale}/a-propos`;
	return {
		title: t.about.title,
		description: t.about.description,
		alternates: {
			canonical,
			languages: Object.fromEntries(
				LOCALES.map((l) => [
					l === "fr" ? "fr-FR" : "en-US",
					`/${l}/a-propos`,
				]),
			),
		},
		openGraph: {
			title: `${t.about.title} · IgnitionAI`,
			description: t.about.description,
			url: `${SITE_URL}${canonical}`,
			type: "profile",
		},
	};
}

export default async function AboutPage({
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

				<div className="mx-auto max-w-4xl px-4 sm:px-6">
					{/* Header */}
					<div className="mx-auto max-w-3xl text-center">
						<div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-gradient-to-r before:from-transparent before:to-ignite-blue-200/40 after:h-px after:w-8 after:bg-gradient-to-l after:from-transparent after:to-ignite-blue-200/40">
							<span className="bg-gradient-to-r from-ignite-blue-500 to-ignite-blue-200 bg-clip-text text-sm font-medium text-transparent">
								{t.aboutPage.eyebrow}
							</span>
						</div>
						<h1 className="animate-gradient bg-[linear-gradient(to_right,var(--color-text-primary),var(--color-ignite-blue-200),var(--color-text-primary),var(--color-amber-400),var(--color-text-primary))] bg-[length:200%_auto] bg-clip-text pb-4 font-display text-4xl font-semibold text-transparent md:text-5xl">
							{t.about.title}
						</h1>
						<p className="text-lg text-text-muted md:text-xl">
							{t.about.subtitle}
						</p>
					</div>

					<p className="mx-auto mt-10 max-w-3xl rounded-2xl border border-surface-3/60 bg-surface-1 p-6 text-center text-sm leading-relaxed text-text-muted md:p-8 md:text-base">
						{t.about.description}
					</p>

					{/* Mission */}
					<section className="mt-16">
						<div className="flex items-start gap-4">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-ignite-blue-500/10 ring-1 ring-ignite-blue-500/20">
								<Target size={22} className="text-ignite-blue-400" />
							</div>
							<div>
								<h2 className="mb-3 font-display text-2xl font-semibold text-text-primary">
									{t.about.mission.title}
								</h2>
								<p className="leading-relaxed text-text-muted">
									{t.about.mission.description}
								</p>
							</div>
						</div>
					</section>

					{/* Expertise */}
					<section className="mt-12">
						<div className="flex items-start gap-4">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-ignite-blue-500/10 ring-1 ring-ignite-blue-500/20">
								<Lightbulb size={22} className="text-ignite-blue-400" />
							</div>
							<div className="flex-1">
								<h2 className="mb-3 font-display text-2xl font-semibold text-text-primary">
									{t.about.expertise.title}
								</h2>
								<ul className="space-y-3">
									{t.about.expertise.items.map((item) => (
										<li key={item} className="flex items-start gap-3 text-text-muted">
											<span
												className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-ignite-blue-500"
												aria-hidden="true"
											/>
											<span className="leading-relaxed">{item}</span>
										</li>
									))}
								</ul>
							</div>
						</div>
					</section>

					{/* Approach */}
					<section className="mt-12">
						<div className="flex items-start gap-4">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-ignite-blue-500/10 ring-1 ring-ignite-blue-500/20">
								<Rocket size={22} className="text-ignite-blue-400" />
							</div>
							<div className="flex-1">
								<h2 className="mb-3 font-display text-2xl font-semibold text-text-primary">
									{t.about.approach.title}
								</h2>
								<p className="mb-4 leading-relaxed text-text-muted">
									{t.about.approach.description}
								</p>
								<ol className="grid gap-2 sm:grid-cols-2">
									{t.about.approach.items.map((item, i) => (
										<li
											key={item}
											className="flex items-start gap-3 rounded-lg border border-surface-3/60 bg-surface-1 p-3 text-sm text-text-muted"
										>
											<span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ignite-blue-500/10 font-display text-xs font-semibold text-ignite-blue-400">
												{i + 1}
											</span>
											<span>{item}</span>
										</li>
									))}
								</ol>
							</div>
						</div>
					</section>

					{/* CTA */}
					<div className="mt-16 rounded-2xl border border-ignite-blue-500/20 bg-ignite-blue-500/5 p-8 text-center md:p-12">
						<h2 className="mb-3 font-display text-2xl font-semibold text-text-primary md:text-3xl">
							{t.about.cta.title}
						</h2>
						<p className="mx-auto mb-6 max-w-xl text-text-muted">
							{t.about.cta.description}
						</p>
						<Link
							href={`/${locale}/contact`}
							className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-t from-ignite-blue-600 to-ignite-blue-500 px-5 py-3 text-sm font-medium text-white transition hover:from-ignite-blue-700 hover:to-ignite-blue-600"
						>
							{t.about.cta.button}
							<ArrowRight size={14} />
						</Link>
					</div>
				</div>
			</main>
			<Footer />
		</>
	);
}
