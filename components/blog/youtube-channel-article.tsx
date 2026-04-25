import Link from "next/link";
import {
	ArrowRight,
	ExternalLink,
	Youtube,
	Quote,
	Code2,
	Network,
	MessageSquare,
	Rocket,
	ShieldCheck,
	Eye,
	Clock,
	Languages,
	Github,
	CalendarRange,
} from "lucide-react";
import {
	youtubeChannelContent,
	type YoutubeChannelContent,
} from "@/content/blog/youtube-channel";
import type { Locale } from "@/lib/i18n/messages";

type Cta = { label: string; href: string; external?: boolean };

/**
 * YouTube channel article uses the **red** accent — YouTube brand-aligned,
 * distinct from ignite-blue (RAG), indigo (Framework), amber (GenAI Labs).
 * Tailwind `red-500` (#ef4444) doubles as the design-system `--color-danger`,
 * but used here as a brand accent only — copy never implies risk.
 */
function CtaButton({
	cta,
	variant = "primary",
}: {
	cta: Cta;
	variant?: "primary" | "secondary";
}) {
	const cls =
		variant === "primary"
			? "group inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-t from-red-600 to-red-500 px-6 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] transition hover:from-red-700 hover:to-red-600"
			: "inline-flex items-center justify-center gap-1.5 rounded-lg border-2 border-white/20 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/40 hover:bg-white/5";
	return (
		<a
			href={cta.href}
			target="_blank"
			rel="noopener noreferrer"
			className={cls}
		>
			{cta.label}
			<ExternalLink
				size={14}
				className="transition-transform group-hover:translate-x-0.5"
				aria-hidden="true"
			/>
		</a>
	);
}

const TOPIC_ICONS = [
	Code2,
	Network,
	MessageSquare,
	Rocket,
	ShieldCheck,
	Eye,
] as const;

const FORMAT_ICONS = [CalendarRange, Clock, Languages, Github] as const;

export default function YoutubeChannelArticle({ locale }: { locale: Locale }) {
	const c: YoutubeChannelContent = youtubeChannelContent[locale];

	return (
		<article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
			{/* ============== HERO ============== */}
			<header className="text-center">
				<div className="mx-auto inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1.5 text-xs font-medium text-red-300">
					<Youtube size={12} aria-hidden="true" />
					{c.eyebrow}
				</div>
				<h1 className="gradient-headline animate-gradient mt-6 pb-4 text-5xl font-extrabold leading-[1.05] tracking-tighter md:text-6xl">
					{c.title}
				</h1>
				<p className="mx-auto max-w-3xl text-xl font-medium text-red-200 md:text-2xl">
					{c.tagline}
				</p>
				<p className="mx-auto mt-4 max-w-3xl text-lg text-slate-300">
					{c.subtitle}
				</p>
				<div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
					<CtaButton cta={c.heroCtas.primary} variant="primary" />
					<CtaButton cta={c.heroCtas.secondary} variant="secondary" />
				</div>
				<blockquote className="mx-auto mt-12 max-w-2xl rounded-2xl border border-surface-3/60 bg-surface-1/50 p-6 text-left">
					<Quote
						size={18}
						className="mb-3 text-red-400"
						aria-hidden="true"
					/>
					<p className="text-base italic leading-relaxed text-slate-200">
						{c.founderQuote}
					</p>
				</blockquote>
			</header>

			{/* ============== WHY ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.whyTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.whyIntro}</p>
					<ul className="mt-6 space-y-3">
						{c.whyBullets.map((b) => (
							<li
								key={b}
								className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
							>
								<span
									className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-red-400"
									aria-hidden="true"
								/>
								<span>{b}</span>
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* ============== TOPICS (6 cards) ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.topicsTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.topicsIntro}</p>
				</div>
				<ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{c.topics.map((t, i) => {
						const Icon = TOPIC_ICONS[i % TOPIC_ICONS.length];
						return (
							<li
								key={t.name}
								className="rounded-xl border border-surface-3/60 bg-surface-1 p-6 transition hover:border-red-500/40"
							>
								<div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10 ring-1 ring-red-500/20">
									<Icon size={16} className="text-red-400" />
								</div>
								<div className="font-display text-lg font-semibold text-white">
									{t.name}
								</div>
								<div className="mt-1 text-xs text-slate-500">{t.tagline}</div>
								<p className="mt-3 text-sm text-slate-300">{t.description}</p>
							</li>
						);
					})}
				</ul>
			</section>

			{/* ============== FORMAT (4 features) ============== */}
			<section className="mt-24">
				<div className="rounded-3xl border border-surface-3/60 bg-gradient-to-br from-surface-1 to-surface-2/40 p-8 md:p-12">
					<div className="mx-auto max-w-3xl text-center">
						<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
							{c.formatTitle}
						</h2>
					</div>
					<dl className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
						{c.formatFeatures.map((f, i) => {
							const Icon = FORMAT_ICONS[i % FORMAT_ICONS.length];
							return (
								<div
									key={f.title}
									className="rounded-xl border border-surface-3/60 bg-surface-0/60 p-5"
								>
									<div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10 ring-1 ring-red-500/20">
										<Icon size={16} className="text-red-400" />
									</div>
									<dt className="font-display text-sm font-semibold text-white">
										{f.title}
									</dt>
									<dd className="mt-2 text-xs leading-relaxed text-slate-400">
										{f.description}
									</dd>
								</div>
							);
						})}
					</dl>
				</div>
			</section>

			{/* ============== COMPANION (links to other products) ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.companionTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.companionIntro}</p>
				</div>
				<ul className="mt-10 grid gap-4 md:grid-cols-3">
					{c.companionLinks.map((l) => (
						<li key={l.name}>
							<a
								href={l.href}
								target="_blank"
								rel="noopener noreferrer"
								className="group block h-full rounded-xl border border-surface-3/60 bg-surface-1 p-5 transition hover:border-red-500/40"
							>
								<div className="font-display text-base font-semibold text-white">
									{l.name}
								</div>
								<p className="mt-2 text-sm text-slate-400">{l.description}</p>
								<span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-red-400 transition group-hover:gap-2">
									{locale === "fr" ? "Visiter" : "Visit"}
									<ArrowRight size={12} />
								</span>
							</a>
						</li>
					))}
				</ul>
			</section>

			{/* ============== FINAL CTA ============== */}
			<section className="mt-24 text-center">
				<div className="mx-auto inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1.5 text-xs font-medium text-red-300">
					<Youtube size={12} aria-hidden="true" />
					@salim4n
				</div>
				<h2 className="gradient-headline animate-gradient mt-6 pb-3 font-display text-3xl font-extrabold tracking-tighter md:text-4xl">
					{c.finalCtaTitle}
				</h2>
				<p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
					{c.finalCtaSubtitle}
				</p>
				<div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
					<CtaButton cta={c.finalCtas.primary} variant="primary" />
					<CtaButton cta={c.finalCtas.secondary} variant="secondary" />
				</div>
			</section>
		</article>
	);
}
