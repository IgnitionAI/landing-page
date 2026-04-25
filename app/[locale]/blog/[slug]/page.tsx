import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";

import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import PageIllustration from "@/components/page-illustration";
import IgnitionragArticle from "@/components/blog/ignitionrag-article";
import RlFrameworkArticle from "@/components/blog/rl-framework-article";
import FormationGenaiArticle from "@/components/blog/formation-genai-article";
import YoutubeChannelArticle from "@/components/blog/youtube-channel-article";
import { messages, type Locale } from "@/lib/i18n/messages";

const LOCALES: Locale[] = ["fr", "en"];
const SITE_URL = "https://ignitionai.fr";

/**
 * Slugs that have a dedicated rich article component. Anything else falls
 * back to the "coming soon" placeholder body.
 */
const RICH_ARTICLE_SLUGS = new Set<string>([
	"ignitionrag",
	"reinforcement-learning-framework",
	"formation-genai",
	"youtube-channel",
]);

export function generateStaticParams() {
	const slugs = messages.fr.blog.articles.map((a) => a.slug);
	return LOCALES.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

function findArticle(locale: Locale, slug: string) {
	return messages[locale].blog.articles.find((a) => a.slug === slug);
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
	const { locale, slug } = await params;
	if (!LOCALES.includes(locale as Locale)) return {};
	const article = findArticle(locale as Locale, slug);
	if (!article) return {};
	const canonical = `/${locale}/blog/${slug}`;
	return {
		title: article.title,
		description: article.excerpt,
		alternates: {
			canonical,
			languages: Object.fromEntries(
				LOCALES.map((l) => [
					l === "fr" ? "fr-FR" : "en-US",
					`/${l}/blog/${slug}`,
				]),
			),
		},
		openGraph: {
			title: `${article.title} · IgnitionAI`,
			description: article.excerpt,
			url: `${SITE_URL}${canonical}`,
			type: "article",
		},
	};
}

export default async function BlogArticlePage({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>;
}) {
	const { locale, slug } = await params;
	if (!LOCALES.includes(locale as Locale)) notFound();
	const localeKey = locale as Locale;
	const article = findArticle(localeKey, slug);
	if (!article) notFound();
	const t = messages[localeKey];

	const isRich = RICH_ARTICLE_SLUGS.has(slug);

	const articleSchema = {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: article.title,
		description: article.excerpt,
		datePublished: article.date,
		author: {
			"@type": "Organization",
			name: "IgnitionAI",
			url: SITE_URL,
		},
		publisher: {
			"@type": "Organization",
			name: "IgnitionAI",
			logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png` },
		},
		inLanguage: locale === "fr" ? "fr-FR" : "en-US",
		url: `${SITE_URL}/${locale}/blog/${slug}`,
	};

	return (
		<>
			<Header />
			<main className="relative overflow-hidden pb-20 pt-28 md:pt-36">
				<PageIllustration />

				{/* Back link — common to all articles */}
				<div className="mx-auto mb-8 max-w-5xl px-4 sm:px-6 lg:px-8">
					<Link
						href={`/${locale}/blog`}
						className="inline-flex items-center gap-1 text-sm text-text-muted transition hover:text-ignite-blue-400"
					>
						<ArrowLeft size={14} />
						{t.actions.backToBlog}
					</Link>
				</div>

				{isRich && slug === "ignitionrag" ? (
					<IgnitionragArticle locale={localeKey} />
				) : isRich && slug === "reinforcement-learning-framework" ? (
					<RlFrameworkArticle locale={localeKey} />
				) : isRich && slug === "formation-genai" ? (
					<FormationGenaiArticle locale={localeKey} />
				) : isRich && slug === "youtube-channel" ? (
					<YoutubeChannelArticle locale={localeKey} />
				) : (
					/* Placeholder body for not-yet-published articles */
					<article className="mx-auto max-w-3xl px-4 sm:px-6">
						<div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
							{article.planned && (
								<span className="rounded-full border border-ignite-blue-500/30 bg-ignite-blue-500/10 px-2 py-0.5 font-medium text-ignite-blue-300">
									{t.blog.plannedLabel}
								</span>
							)}
							{article.tags.map((tag) => (
								<span
									key={tag}
									className="rounded-full border border-surface-3/60 bg-surface-2 px-2 py-0.5 text-text-muted"
								>
									{tag}
								</span>
							))}
							<span className="inline-flex items-center gap-1 text-text-subtle">
								<Clock size={12} />
								{article.date}
							</span>
						</div>

						<h1 className="animate-gradient bg-[linear-gradient(to_right,var(--color-text-primary),var(--color-ignite-blue-200),var(--color-text-primary),var(--color-amber-400),var(--color-text-primary))] bg-[length:200%_auto] bg-clip-text pb-4 font-display text-4xl font-semibold text-transparent md:text-5xl">
							{article.title}
						</h1>

						<p className="mt-4 text-lg text-text-muted md:text-xl">
							{article.excerpt}
						</p>

						<div className="mt-12 rounded-2xl border border-dashed border-surface-3 bg-surface-1/50 p-8 text-center">
							<p className="font-display text-base text-text-primary">
								{t.blogArticle.beingWritten}
							</p>
							<p className="mx-auto mt-2 max-w-md text-sm text-text-muted">
								{t.blogArticle.comingSoon}
							</p>
							<Link
								href={`/${locale}/contact`}
								className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-t from-ignite-blue-600 to-ignite-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:from-ignite-blue-700 hover:to-ignite-blue-600"
							>
								{t.actions.discussTopic}
							</Link>
						</div>
					</article>
				)}
			</main>
			<Footer />

			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD.
				dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
			/>
		</>
	);
}
