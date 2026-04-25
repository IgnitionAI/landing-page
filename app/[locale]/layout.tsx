import { notFound } from "next/navigation";
import type { ReactNode } from "react";

const LOCALES = ["fr", "en"] as const;
type Locale = (typeof LOCALES)[number];

export function generateStaticParams() {
	return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
	children,
	params,
}: {
	children: ReactNode;
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	if (!LOCALES.includes(locale as Locale)) {
		notFound();
	}
	return <>{children}</>;
}
