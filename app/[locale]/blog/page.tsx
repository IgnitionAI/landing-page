import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ArrowRight } from "lucide-react";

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
	const canonical = `/${locale}/blog`;
	return {
		title: t.blog.title,
		description: t.blog.subtitle,
		alternates: {
			canonical,
			languages: Object.fromEntries(
				LOCALES.map((l) => [
					l === "fr" ? "fr-FR" : "en-US",
					`/${l}/blog`,
				]),
			),
		},
		openGraph: {
			title: `${t.blog.title} · IgnitionAI`,
			description: t.blog.subtitle,
			url: `${SITE_URL}${canonical}`,
			type: "website",
		},
	};
}

export default async function BlogIndexPage({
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
					<div className="mx-auto max-w-3xl text-center">
						<h1 className="animate-gradient bg-[linear-gradient(to_right,var(--color-text-primary),var(--color-ignite-blue-200),var(--color-text-primary),var(--color-amber-400),var(--color-text-primary))] bg-[length:200%_auto] bg-clip-text pb-4 font-display text-4xl font-semibold text-transparent md:text-5xl">
							{t.blog.title}
						</h1>
						<p className="text-lg text-text-muted md:text-xl">
							{t.blog.subtitle}
						</p>
					</div>

					<p className="mx-auto mt-10 max-w-2xl rounded-2xl border border-surface-3/60 bg-surface-1 p-5 text-center text-sm text-text-muted">
						{t.blog.empty}
					</p>

					{/* Articles */}
					<ul className="mt-10 space-y-4">
						{t.blog.articles.map((a) => (
							<li key={a.slug}>
								<Link
									href={`/${locale}/blog/${a.slug}`}
									className="group block rounded-2xl border border-surface-3/60 bg-surface-1 p-6 transition hover:border-ignite-blue-500/40 hover:bg-surface-2/60"
								>
									<div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
										{a.planned && (
											<span className="rounded-full border border-ignite-blue-500/30 bg-ignite-blue-500/10 px-2 py-0.5 font-medium text-ignite-blue-300">
												{t.blog.plannedLabel}
											</span>
										)}
										{a.tags.map((tag) => (
											<span
												key={tag}
												className="rounded-full border border-surface-3/60 bg-surface-2 px-2 py-0.5 text-text-muted"
											>
												{tag}
											</span>
										))}
										<span className="inline-flex items-center gap-1 text-text-subtle">
											<Clock size={12} />
											{a.date}
										</span>
									</div>
									<h2 className="font-display text-xl font-semibold text-text-primary transition group-hover:text-ignite-blue-300">
										{a.title}
									</h2>
									<p className="mt-2 text-sm leading-relaxed text-text-muted">
										{a.excerpt}
									</p>
									<span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ignite-blue-400 transition group-hover:gap-2">
										{t.blog.readMore}
										<ArrowRight size={14} />
									</span>
								</Link>
							</li>
						))}
					</ul>
				</div>
			</main>
			<Footer />
		</>
	);
}
