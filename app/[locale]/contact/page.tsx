import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Calendar, Mail, Sparkles } from "lucide-react";

import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import PageIllustration from "@/components/page-illustration";
import ContactForm from "@/components/contact-form";
import ContactChat from "@/components/contact-chat";
import {
	messages,
	SUPPORT_EMAIL,
	CALENDLY_URL,
	type Locale,
} from "@/lib/i18n/messages";

const LOCALES: Locale[] = ["fr", "en"];
const SITE_URL = "https://ignitionai.fr";

const METHOD_ICONS = [Calendar, Mail, Sparkles] as const;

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
	const canonical = `/${locale}/contact`;
	return {
		title: t.contactPage.title,
		description: t.contactPage.subtitle,
		alternates: {
			canonical,
			languages: Object.fromEntries(
				LOCALES.map((l) => [
					l === "fr" ? "fr-FR" : "en-US",
					`/${l}/contact`,
				]),
			),
		},
		openGraph: {
			title: `${t.contactPage.title} · IgnitionAI`,
			description: t.contactPage.subtitle,
			url: `${SITE_URL}${canonical}`,
			type: "website",
		},
	};
}

export default async function ContactPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	if (!LOCALES.includes(locale as Locale)) notFound();
	const t = messages[locale as Locale];

	const methodHrefs = [CALENDLY_URL, `mailto:${SUPPORT_EMAIL}`, "#chat"];

	return (
		<>
			<Header />
			<main className="relative overflow-hidden pb-20 pt-28 md:pt-36">
				<PageIllustration />

				<div className="mx-auto max-w-5xl px-4 sm:px-6">
					{/* Header */}
					<div className="mx-auto max-w-3xl text-center">
						<h1 className="animate-gradient bg-[linear-gradient(to_right,var(--color-text-primary),var(--color-ignite-blue-200),var(--color-text-primary),var(--color-amber-400),var(--color-text-primary))] bg-[length:200%_auto] bg-clip-text pb-4 font-display text-4xl font-semibold text-transparent md:text-5xl">
							{t.contactPage.title}
						</h1>
						<p className="text-lg text-text-muted md:text-xl">
							{t.contactPage.subtitle}
						</p>
					</div>

					{/* 3 contact methods */}
					<ul className="mx-auto mt-12 grid gap-4 md:grid-cols-3">
						{t.contactPage.methods.map((m, i) => {
							const Icon = METHOD_ICONS[i % METHOD_ICONS.length];
							const href = methodHrefs[i] ?? "#";
							const external =
								href.startsWith("http") || href.startsWith("mailto:");
							return (
								<li key={m.label}>
									<a
										href={href}
										{...(external && href.startsWith("http")
											? { target: "_blank", rel: "noopener noreferrer" }
											: {})}
										className="group flex h-full flex-col rounded-2xl border border-surface-3/60 bg-surface-1 p-5 transition hover:border-ignite-blue-500/40 hover:bg-surface-2/70"
									>
										<div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-ignite-blue-500/10 ring-1 ring-ignite-blue-500/20">
											<Icon size={18} className="text-ignite-blue-400" />
										</div>
										<h3 className="font-display text-base font-semibold text-text-primary">
											{m.label}
										</h3>
										<p className="mt-1 flex-1 text-sm text-text-muted">
											{m.description}
										</p>
										<span className="mt-3 text-sm font-medium text-ignite-blue-400 transition group-hover:underline">
											{m.cta} →
										</span>
									</a>
								</li>
							);
						})}
					</ul>

					{/* Form + Sophie */}
					<div className="mt-16 grid gap-10 lg:grid-cols-5">
						{/* Form */}
						<section className="lg:col-span-2">
							<h2 className="mb-2 font-display text-2xl font-semibold text-text-primary">
								{t.contactPage.formTitle}
							</h2>
							<p className="mb-6 text-sm text-text-muted">
								{t.contactPage.formSubtitle}
							</p>
							<div className="rounded-2xl border border-surface-3/60 bg-surface-1 p-5 md:p-6">
								<ContactForm />
							</div>
						</section>

						{/* Sophie */}
						<section id="chat" className="lg:col-span-3">
							<h2 className="mb-2 font-display text-2xl font-semibold text-text-primary">
								{t.contactPage.sophieTitle}
							</h2>
							<p className="mb-6 text-sm text-text-muted">
								{t.contactPage.sophieDescription}
							</p>
							<ContactChat />
						</section>
					</div>
				</div>
			</main>
			<Footer />
		</>
	);
}
