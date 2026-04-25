import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Analytics } from "@vercel/analytics/next";

import "./globals.css";
import { I18nProvider } from "@/lib/i18n/use-i18n";
import StructuredData from "@/components/structured-data";

// Inter var + JetBrains Mono are loaded via @font-face in globals.css
// (self-hosted woff2 under /public/fonts, copied from the design system pack).

const SITE_URL = "https://ignitionai.fr";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: "IgnitionAI — Agence IA sur mesure : RAG, agents LLM, consulting",
		template: "%s · IgnitionAI",
	},
	description:
		"Agence IA française spécialisée RAG entreprise, agents conversationnels LLM et solutions IA sur mesure. 85%+ de précision mesurée, SLA 99.9%, déploiement en 4 à 8 semaines.",
	applicationName: "IgnitionAI",
	authors: [{ name: "IgnitionAI", url: SITE_URL }],
	creator: "IgnitionAI",
	publisher: "IgnitionAI",
	// SVG favicon stays primary for modern browsers. `/icon` and
	// `/apple-icon` are generated PNG fallbacks (`app/icon.tsx` /
	// `app/apple-icon.tsx`) — referenced explicitly here so the metadata
	// override doesn't drop them from the head.
	icons: {
		icon: [
			{ url: "/favicon.svg", type: "image/svg+xml" },
			{ url: "/icon", sizes: "512x512", type: "image/png" },
		],
		apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
	},
	alternates: {
		canonical: "/",
		languages: {
			"fr-FR": "/fr",
			"en-US": "/en",
			"x-default": "/fr",
		},
	},
	// OG / Twitter images are generated at request time by
	// `app/opengraph-image.tsx`. Next.js auto-injects them into the
	// metadata for every route — we don't list them here so the dynamic
	// version always wins.
	openGraph: {
		type: "website",
		siteName: "IgnitionAI",
		title: "IgnitionAI — Agence IA sur mesure : RAG, agents LLM, consulting",
		description:
			"Agence IA française spécialisée RAG entreprise et agents LLM. 85%+ de précision, SLA 99.9%, déploiement en 4 à 8 semaines.",
		url: SITE_URL,
		locale: "fr_FR",
		alternateLocale: ["en_US"],
	},
	twitter: {
		card: "summary_large_image",
		title: "IgnitionAI — Agence IA sur mesure",
		description:
			"Agence IA française · RAG entreprise · Agents LLM · 85%+ précision · SLA 99.9%.",
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
};

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#3b82f6" },
		{ media: "(prefers-color-scheme: dark)", color: "#0a192f" },
	],
	width: "device-width",
	initialScale: 1,
	maximumScale: 5,
};

/**
 * Reads the `x-locale` header set by middleware.ts. If absent (eg. during
 * first request before middleware resolves), falls back to the default
 * locale. Ensures <html lang> is correct on SSR.
 */
async function resolveLocale(): Promise<"fr" | "en"> {
	const hdrs = await headers();
	const loc = hdrs.get("x-locale");
	return loc === "en" ? "en" : "fr";
}

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const locale = await resolveLocale();

	return (
		<html lang={locale} suppressHydrationWarning>
			<body className="antialiased">
				<I18nProvider initialLocale={locale}>{children}</I18nProvider>
				<StructuredData />
				<Analytics />
			</body>
		</html>
	);
}
