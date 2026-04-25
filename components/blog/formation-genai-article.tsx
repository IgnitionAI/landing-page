import Link from "next/link";
import {
	ArrowRight,
	ExternalLink,
	GraduationCap,
	Quote,
	Check,
	Star,
	Brain,
	Database,
	Gauge,
	Activity,
	Network,
	Sparkles,
	ShieldCheck,
} from "lucide-react";
import {
	formationGenaiContent,
	type FormationGenaiContent,
} from "@/content/blog/formation-genai";
import type { Locale } from "@/lib/i18n/messages";

type Cta = { label: string; href: string; external?: boolean };

/**
 * Formation GenAI uses the **amber** accent — already in the design system
 * @theme as `--color-amber-400`, semantically warm (training/value), and
 * visually distinct from the IgnitionRAG (ignite-blue) and RL framework
 * (indigo) articles inside the same blog index.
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
			? "group inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-t from-amber-600 to-amber-500 px-6 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] transition hover:from-amber-700 hover:to-amber-600"
			: "inline-flex items-center justify-center gap-1.5 rounded-lg border-2 border-white/20 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/40 hover:bg-white/5";
	const Icon = cta.external ? ExternalLink : ArrowRight;
	return cta.external ? (
		<a
			href={cta.href}
			target="_blank"
			rel="noopener noreferrer"
			className={cls}
		>
			{cta.label}
			<Icon
				size={14}
				className="transition-transform group-hover:translate-x-0.5"
				aria-hidden="true"
			/>
		</a>
	) : (
		<Link href={cta.href} className={cls}>
			{cta.label}
			<Icon
				size={14}
				className="transition-transform group-hover:translate-x-0.5"
				aria-hidden="true"
			/>
		</Link>
	);
}

const PILLAR_ICONS = [Brain, Database, Gauge, Activity, Network, Sparkles] as const;

export default function FormationGenaiArticle({ locale }: { locale: Locale }) {
	const c: FormationGenaiContent = formationGenaiContent[locale];

	return (
		<article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
			{/* ============== HERO ============== */}
			<header className="text-center">
				<div className="mx-auto inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-1.5 text-xs font-medium text-amber-300">
					<GraduationCap size={12} aria-hidden="true" />
					{c.eyebrow}
				</div>
				<h1 className="gradient-headline animate-gradient mt-6 pb-4 text-5xl font-extrabold leading-[1.05] tracking-tighter md:text-6xl">
					{c.title}
				</h1>
				<p className="mx-auto max-w-3xl text-xl font-medium text-amber-200 md:text-2xl">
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
						className="mb-3 text-amber-400"
						aria-hidden="true"
					/>
					<p className="text-base italic leading-relaxed text-slate-200">
						{c.founderQuote}
					</p>
				</blockquote>
			</header>

			{/* ============== TRUST BAR ============== */}
			<section className="mt-16">
				<p className="text-center text-xs uppercase tracking-wider text-slate-500">
					{c.trustTitle}
				</p>
				<ul className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
					{c.trustLogos.map((logo) => (
						<li
							key={logo}
							className="font-display text-base font-semibold text-slate-400 transition hover:text-amber-300 md:text-lg"
						>
							{logo}
						</li>
					))}
				</ul>
			</section>

			{/* ============== PROGRAMME (6 pillars) ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.programmeTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.programmeIntro}</p>
				</div>
				<ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{c.pillars.map((p, i) => {
						const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length];
						return (
							<li
								key={p.name}
								className="rounded-xl border border-surface-3/60 bg-surface-1 p-6 transition hover:border-amber-500/40"
							>
								<div className="mb-3 flex items-center gap-3">
									<div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10 ring-1 ring-amber-500/20">
										<Icon size={16} className="text-amber-400" />
									</div>
									<span className="font-mono text-xs uppercase tracking-wider text-amber-400">
										0{i + 1}
									</span>
								</div>
								<div className="font-display text-lg font-semibold text-white">
									{p.name}
								</div>
								<div className="mt-1 text-xs text-slate-500">{p.tagline}</div>
								<p className="mt-3 text-sm text-slate-300">{p.description}</p>
							</li>
						);
					})}
				</ul>
			</section>

			{/* ============== OUTCOMES (3 areas) ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.outcomesTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.outcomesIntro}</p>
				</div>
				<div className="mt-10 grid gap-6 lg:grid-cols-3">
					{c.outcomes.map((area) => (
						<div
							key={area.area}
							className="rounded-2xl border border-surface-3/60 bg-surface-1 p-6"
						>
							<div className="font-display text-base font-semibold text-amber-300">
								{area.area}
							</div>
							<ul className="mt-4 space-y-3">
								{area.bullets.map((b) => (
									<li
										key={b}
										className="flex items-start gap-2 text-sm leading-relaxed text-slate-300"
									>
										<Check
											size={14}
											className="mt-0.5 shrink-0 text-amber-400"
											aria-hidden="true"
										/>
										<span>{b}</span>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</section>

			{/* ============== STACK ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.stackTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.stackIntro}</p>
				</div>
				<ul className="mt-10 flex flex-wrap justify-center gap-3">
					{c.stack.map((tech) => (
						<li
							key={tech}
							className="rounded-full border border-surface-3/60 bg-surface-1 px-4 py-1.5 text-sm font-medium text-slate-200"
						>
							{tech}
						</li>
					))}
				</ul>
			</section>

			{/* ============== AUDIENCE + FORMAT ============== */}
			<section className="mt-24 grid gap-6 md:grid-cols-2">
				<div className="rounded-2xl border border-surface-3/60 bg-surface-1 p-6 md:p-8">
					<h2 className="font-display text-2xl font-extrabold tracking-tight text-white">
						{c.audienceTitle}
					</h2>
					<ul className="mt-5 space-y-3">
						{c.audienceBullets.map((b) => (
							<li
								key={b}
								className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
							>
								<span
									className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
									aria-hidden="true"
								/>
								<span>{b}</span>
							</li>
						))}
					</ul>
				</div>
				<div className="rounded-2xl border border-surface-3/60 bg-surface-1 p-6 md:p-8">
					<h2 className="font-display text-2xl font-extrabold tracking-tight text-white">
						{c.formatTitle}
					</h2>
					<ul className="mt-5 space-y-3">
						{c.formatBullets.map((b) => (
							<li
								key={b}
								className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
							>
								<Check
									size={14}
									className="mt-0.5 shrink-0 text-amber-400"
									aria-hidden="true"
								/>
								<span>{b}</span>
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* ============== TESTIMONIALS ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.testimonialsTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.testimonialsIntro}</p>
				</div>
				<ul className="mt-12 grid gap-4 md:grid-cols-2">
					{c.testimonials.map((t) => (
						<li
							key={t.author}
							className="flex h-full flex-col rounded-2xl border border-surface-3/60 bg-surface-1 p-6"
						>
							<Quote
								size={18}
								className="mb-3 text-amber-400"
								aria-hidden="true"
							/>
							<blockquote className="flex-1 text-sm leading-relaxed text-slate-200">
								“{t.quote}”
							</blockquote>
							<div className="mt-5 border-t border-surface-3/60 pt-4 text-xs">
								<div className="font-display font-semibold text-white">
									{t.author}
								</div>
								<div className="text-slate-400">
									{t.role} · {t.company}
								</div>
							</div>
						</li>
					))}
				</ul>
			</section>

			{/* ============== PRICING ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.pricingTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.pricingIntro}</p>
				</div>
				<div className="mx-auto mt-12 max-w-md">
					<div className="relative rounded-2xl border border-amber-500/40 bg-gradient-to-b from-amber-500/10 to-surface-1 p-8 ring-1 ring-amber-500/30">
						<span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-3 py-0.5 text-xs font-semibold text-white">
							<Star size={10} aria-hidden="true" />
							{locale === "fr" ? "Le plus simple" : "Simplest"}
						</span>
						<div className="text-center">
							<div className="font-display text-base font-semibold text-amber-300">
								{c.plan.name}
							</div>
							<div className="mt-2 font-display text-5xl font-extrabold text-white">
								{c.plan.price}
							</div>
							<div className="mt-1 text-xs text-slate-400">
								{c.plan.billing}
							</div>
						</div>
						<ul className="mt-6 space-y-2 text-sm text-slate-300">
							{c.plan.bullets.map((b) => (
								<li key={b} className="flex items-start gap-2">
									<Check
										size={14}
										className="mt-0.5 shrink-0 text-amber-400"
										aria-hidden="true"
									/>
									<span>{b}</span>
								</li>
							))}
						</ul>
						<a
							href={c.plan.cta.href}
							target="_blank"
							rel="noopener noreferrer"
							className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-t from-amber-600 to-amber-500 px-4 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] transition hover:from-amber-700 hover:to-amber-600"
						>
							{c.plan.cta.label}
							<ExternalLink size={14} aria-hidden="true" />
						</a>
					</div>
					<p className="mt-4 inline-flex w-full items-center justify-center gap-2 text-center text-sm text-slate-400">
						<ShieldCheck
							size={14}
							className="text-amber-400"
							aria-hidden="true"
						/>
						{c.guarantee}
					</p>
				</div>
			</section>

			{/* ============== TASTER (free repo preview) ============== */}
			<section className="mt-24">
				<div className="rounded-3xl border border-surface-3/60 bg-gradient-to-br from-surface-1 to-surface-2/40 p-8 md:p-12">
					<div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
						<div>
							<h2 className="font-display text-xl font-extrabold tracking-tight text-white md:text-2xl">
								{c.taster.title}
							</h2>
							<p className="mt-2 max-w-2xl text-sm text-slate-300">
								{c.taster.description}
							</p>
						</div>
						<a
							href={c.taster.cta.href}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-surface-3 bg-surface-2 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-amber-500/40 hover:text-amber-300"
						>
							{c.taster.cta.label}
							<ExternalLink size={14} aria-hidden="true" />
						</a>
					</div>
				</div>
			</section>

			{/* ============== FINAL CTA ============== */}
			<section className="mt-24 text-center">
				<h2 className="gradient-headline animate-gradient pb-3 font-display text-3xl font-extrabold tracking-tighter md:text-4xl">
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
