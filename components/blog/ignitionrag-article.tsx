import Link from "next/link";
import {
	ArrowRight,
	ExternalLink,
	Sparkles,
	Layers,
	Workflow,
	Search,
	Zap,
	ShieldCheck,
	Quote,
	Check,
	Star,
} from "lucide-react";
import {
	ignitionragContent,
	type IgnitionragContent,
} from "@/content/blog/ignitionrag";
import type { Locale } from "@/lib/i18n/messages";

type Cta = { label: string; href: string; external?: boolean };

function CtaButton({
	cta,
	variant = "primary",
}: {
	cta: Cta;
	variant?: "primary" | "secondary";
}) {
	const cls =
		variant === "primary"
			? "btn-primary group inline-flex items-center justify-center gap-1.5 rounded-lg px-6 py-3 text-sm font-semibold"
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

const STACK_ICONS = [Sparkles, Layers, Search, Zap, Workflow, Workflow, Layers] as const;

export default function IgnitionragArticle({ locale }: { locale: Locale }) {
	const c: IgnitionragContent = ignitionragContent[locale];

	return (
		<article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
			{/* ============== HERO ============== */}
			<header className="text-center">
				<div className="mx-auto inline-flex items-center gap-2 rounded-full border border-ignite-blue-500/20 bg-ignite-blue-500/10 px-4 py-1.5 text-xs font-medium text-ignite-blue-300">
					<Sparkles size={12} aria-hidden="true" />
					{c.eyebrow}
				</div>
				<h1 className="gradient-headline animate-gradient mt-6 pb-4 text-5xl font-extrabold leading-[1.05] tracking-tighter md:text-6xl">
					{c.title}
				</h1>
				<p className="mx-auto max-w-3xl text-xl font-medium text-ignite-blue-200 md:text-2xl">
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
						className="mb-3 text-ignite-blue-400"
						aria-hidden="true"
					/>
					<p className="text-base italic leading-relaxed text-slate-200">
						{c.tagline2}
					</p>
				</blockquote>
			</header>

			{/* ============== STACK ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.stackTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.stackIntro}</p>
				</div>
				<ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{c.stack.map((block, i) => {
						const Icon = STACK_ICONS[i % STACK_ICONS.length];
						return (
							<li
								key={block.name}
								className="rounded-xl border border-surface-3/60 bg-surface-1 p-5"
							>
								<div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-ignite-blue-500/10 ring-1 ring-ignite-blue-500/20">
									<Icon size={16} className="text-ignite-blue-400" />
								</div>
								<div className="font-display text-base font-semibold text-white">
									{block.name}
								</div>
								<p className="mt-1 text-sm text-slate-400">{block.description}</p>
							</li>
						);
					})}
				</ul>
			</section>

			{/* ============== PIPELINE ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.pipelineTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.pipelineIntro}</p>
				</div>
				<ol className="relative mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-4">
					<div
						className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px md:block"
						style={{
							background:
								"linear-gradient(to right, transparent, var(--color-ignite-blue-500) 15%, var(--color-ignite-blue-500) 85%, transparent)",
						}}
						aria-hidden="true"
					/>
					{c.pipeline.map((step, i) => (
						<li
							key={step.label}
							className="relative flex flex-col items-center text-center md:items-start md:text-left"
						>
							<div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-ignite-blue-500/40 bg-surface-1 ring-4 ring-surface-0">
								<span className="font-display text-base font-bold text-ignite-blue-400">
									{i + 1}
								</span>
							</div>
							<h3 className="mt-4 font-display text-base font-semibold text-white">
								{step.label}
							</h3>
							<p className="mt-1 text-sm text-slate-400">{step.description}</p>
						</li>
					))}
				</ol>
			</section>

			{/* ============== COMPARISONS ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.comparisonTitle}
					</h2>
				</div>
				<ul className="mt-10 grid gap-6 md:grid-cols-2">
					{c.comparisons.map((row) => (
						<li
							key={row.against}
							className="rounded-2xl border border-surface-3/60 bg-surface-1 p-6"
						>
							<div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-0.5 text-xs font-medium text-indigo-300 ring-1 ring-indigo-500/20">
								{row.against}
							</div>
							<p className="text-sm leading-relaxed text-slate-300">{row.quote}</p>
						</li>
					))}
				</ul>
			</section>

			{/* ============== BYOK ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.byokTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.byokIntro}</p>
				</div>
				<ul className="mt-10 flex flex-wrap justify-center gap-3">
					{c.byokProviders.map((provider) => (
						<li
							key={provider}
							className="rounded-full border border-surface-3/60 bg-surface-1 px-4 py-1.5 text-sm font-medium text-slate-200"
						>
							{provider}
						</li>
					))}
				</ul>
				<p className="mx-auto mt-8 max-w-2xl text-center text-base italic text-slate-400">
					“{c.byokQuote}”
				</p>
			</section>

			{/* ============== DECISION MAKERS ============== */}
			<section className="mt-24">
				<div className="rounded-3xl border border-surface-3/60 bg-gradient-to-br from-surface-1 to-surface-2/40 p-8 md:p-12">
					<div className="mx-auto max-w-3xl text-center">
						<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
							{c.decisionTitle}
						</h2>
						<p className="mt-4 text-lg text-slate-300">{c.decisionIntro}</p>
					</div>

					<dl className="mt-10 grid gap-6 md:grid-cols-3">
						{c.decisionMetrics.map((m) => (
							<div
								key={m.label}
								className="rounded-2xl border border-ignite-blue-500/20 bg-surface-0/60 p-5 text-center"
							>
								<dt className="font-display text-3xl font-semibold text-ignite-blue-400 md:text-4xl">
									{m.value}
								</dt>
								<dd className="mt-2 text-xs text-slate-400">{m.label}</dd>
							</div>
						))}
					</dl>

					<ul className="mt-10 grid gap-3 md:grid-cols-2">
						{c.decisionFeatures.map((feature) => (
							<li
								key={feature}
								className="flex items-start gap-3 text-sm text-slate-300"
							>
								<Check
									size={16}
									className="mt-0.5 shrink-0 text-ignite-blue-400"
									aria-hidden="true"
								/>
								<span>{feature}</span>
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* ============== STEPS ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.stepsTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.stepsIntro}</p>
				</div>
				<ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
					{c.steps.map((step) => (
						<li
							key={step.number}
							className="rounded-xl border border-surface-3/60 bg-surface-1 p-5"
						>
							<div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-ignite-blue-500/15 font-display text-sm font-bold text-ignite-blue-300 ring-1 ring-ignite-blue-500/30">
								{step.number}
							</div>
							<div className="font-display text-base font-semibold text-white">
								{step.title}
							</div>
							<p className="mt-1 text-sm text-slate-400">{step.description}</p>
						</li>
					))}
				</ol>
			</section>

			{/* ============== PLANS ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.plansTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.plansIntro}</p>
				</div>
				<ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
					{c.plans.map((plan) => (
						<li
							key={plan.name}
							className={`relative flex flex-col rounded-2xl border p-6 ${
								plan.highlight
									? "border-ignite-blue-500/40 bg-gradient-to-b from-ignite-blue-500/10 to-surface-1 ring-1 ring-ignite-blue-500/30"
									: "border-surface-3/60 bg-surface-1"
							}`}
						>
							{plan.highlight && (
								<span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-gradient-to-r from-ignite-blue-500 to-ignite-blue-600 px-3 py-0.5 text-xs font-semibold text-white">
									<Star size={10} aria-hidden="true" />
									{plan.tagline}
								</span>
							)}
							<div className="font-display text-lg font-semibold text-white">
								{plan.name}
							</div>
							<div className="mt-1 font-display text-3xl font-extrabold text-white">
								{plan.price}
							</div>
							{!plan.highlight && (
								<div className="mt-1 text-xs text-slate-400">{plan.tagline}</div>
							)}
							<ul className="mt-5 flex-1 space-y-2 text-sm text-slate-300">
								{plan.bullets.map((b) => (
									<li key={b} className="flex items-start gap-2">
										<Check
											size={14}
											className="mt-0.5 shrink-0 text-ignite-blue-400"
											aria-hidden="true"
										/>
										<span>{b}</span>
									</li>
								))}
							</ul>
							<a
								href={plan.cta.href}
								{...(plan.cta.external
									? { target: "_blank", rel: "noopener noreferrer" }
									: {})}
								className={`mt-6 inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition ${
									plan.highlight
										? "bg-gradient-to-t from-ignite-blue-600 to-ignite-blue-500 text-white hover:from-ignite-blue-700 hover:to-ignite-blue-600"
										: "border border-surface-3 bg-surface-2 text-slate-200 hover:border-ignite-blue-500/40 hover:bg-surface-3"
								}`}
							>
								{plan.cta.label}
							</a>
						</li>
					))}
				</ul>
				<p className="mt-6 text-center text-xs text-slate-500">{c.plansFootnote}</p>
			</section>

			{/* ============== CODE ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.codeTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.codeIntro}</p>
				</div>
				<div className="mt-10 overflow-hidden rounded-xl border border-surface-3/60 bg-surface-0/80 shadow-2xl">
					<div className="flex items-center gap-2 border-b border-surface-3/60 px-4 py-2.5">
						<span className="h-3 w-3 rounded-full bg-red-500/60" aria-hidden="true" />
						<span className="h-3 w-3 rounded-full bg-amber-400/60" aria-hidden="true" />
						<span className="h-3 w-3 rounded-full bg-green-500/60" aria-hidden="true" />
						<span className="ml-3 font-mono text-xs text-slate-500">
							quickstart.ts
						</span>
					</div>
					<pre className="overflow-x-auto p-5 font-mono text-sm leading-relaxed text-slate-200">
						<code>{c.codeSnippet}</code>
					</pre>
				</div>
			</section>

			{/* ============== SECURITY ============== */}
			<section className="mt-24">
				<div className="rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/5 to-surface-1 p-8 md:p-12">
					<div className="flex items-start gap-4">
						<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 ring-1 ring-indigo-500/20">
							<ShieldCheck size={22} className="text-indigo-400" />
						</div>
						<div>
							<h2 className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">
								{c.securityTitle}
							</h2>
							<ul className="mt-6 space-y-3">
								{c.securityBullets.map((b) => (
									<li
										key={b}
										className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
									>
										<span
											className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
											aria-hidden="true"
										/>
										<span>{b}</span>
									</li>
								))}
							</ul>
						</div>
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
				<p className="mt-6 text-sm text-slate-500">{c.support}</p>
			</section>
		</article>
	);
}
