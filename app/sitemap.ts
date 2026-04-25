import type { MetadataRoute } from "next";
import { messages } from "@/lib/i18n/messages";

const BASE_URL = "https://ignitionai.fr";
const LOCALES = ["fr", "en"] as const;

// Top-level static routes — each is materialised under /{fr,en}/<route>.
const STATIC_ROUTES: Array<{
	path: string;
	changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
	priority: number;
}> = [
	{ path: "", changeFrequency: "weekly", priority: 1.0 },
	{ path: "/services/rag", changeFrequency: "monthly", priority: 0.9 },
	{ path: "/services/agents-conversationnels", changeFrequency: "monthly", priority: 0.9 },
	{ path: "/services/llm", changeFrequency: "monthly", priority: 0.9 },
	{ path: "/services/agents-autonomes", changeFrequency: "monthly", priority: 0.9 },
	{ path: "/realisations", changeFrequency: "monthly", priority: 0.8 },
	{ path: "/a-propos", changeFrequency: "yearly", priority: 0.6 },
	{ path: "/contact", changeFrequency: "yearly", priority: 0.8 },
	{ path: "/blog", changeFrequency: "weekly", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
	const now = new Date();

	// Dynamic blog article routes derived from i18n messages.
	const blogRoutes = messages.fr.blog.articles.map((article) => ({
		path: `/blog/${article.slug}`,
		changeFrequency: "monthly" as const,
		priority: 0.5,
	}));

	const allRoutes = [...STATIC_ROUTES, ...blogRoutes];

	return allRoutes.flatMap(({ path, changeFrequency, priority }) =>
		LOCALES.map((locale) => ({
			url: `${BASE_URL}/${locale}${path}`,
			lastModified: now,
			changeFrequency,
			priority,
			alternates: {
				languages: Object.fromEntries(
					LOCALES.map((l) => [
						l === "fr" ? "fr-FR" : "en-US",
						`${BASE_URL}/${l}${path}`,
					]),
				),
			},
		})),
	);
}
