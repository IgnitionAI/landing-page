import Link from "next/link";
import {
	ArrowRight,
	ExternalLink,
	Boxes,
	Cpu,
	Zap,
	Rocket,
	Quote,
	Check,
	Star,
	GitBranch,
} from "lucide-react";
import {
	rlFrameworkContent,
	type RlFrameworkContent,
} from "@/content/blog/rl-framework";
import type { Locale } from "@/lib/i18n/messages";

type Cta = { label: string; href: string; external?: boolean };

/**
 * RL framework article uses the **indigo** accent of the design-system
 * (cf. ignitionai-design-system/project/colors_and_type.css — `--indigo-500`
 * is the framework surface accent, while `--ignite-blue-500` belongs to
 * the agency surface). Visually that distinguishes this article from the
 * IgnitionRAG one inside the same blog index.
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
			? "group inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-t from-indigo-600 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] transition hover:from-indigo-700 hover:to-indigo-600"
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

/**
 * Code block with macOS chrome — the framework signature look (per the
 * design-system README: "Quickstart code card: rounded-xl bg-slate-900/60
 * border border-slate-800, window chrome bar with three 12×12 traffic
 * dots").
 */
function CodeCard({ filename, code }: { filename: string; code: string }) {
	return (
		<div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60 shadow-2xl">
			<div className="flex items-center gap-2 border-b border-slate-800 px-4 py-2.5">
				<span
					className="h-3 w-3 rounded-full bg-red-500/60"
					aria-hidden="true"
				/>
				<span
					className="h-3 w-3 rounded-full bg-amber-400/60"
					aria-hidden="true"
				/>
				<span
					className="h-3 w-3 rounded-full bg-green-500/60"
					aria-hidden="true"
				/>
				<span className="ml-3 font-mono text-xs text-slate-500">
					{filename}
				</span>
			</div>
			<pre className="overflow-x-auto p-5 font-mono text-sm leading-relaxed text-slate-200">
				<code>{code}</code>
			</pre>
		</div>
	);
}

export default function RlFrameworkArticle({ locale }: { locale: Locale }) {
	const c: RlFrameworkContent = rlFrameworkContent[locale];

	return (
		<article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
			{/* ============== HERO ============== */}
			<header className="text-center">
				<div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300">
					<GitBranch size={12} aria-hidden="true" />
					{c.eyebrow}
				</div>
				<h1 className="gradient-headline animate-gradient mt-6 pb-4 text-5xl font-extrabold leading-[1.05] tracking-tighter md:text-6xl">
					{c.title}
				</h1>
				<p className="mx-auto max-w-3xl text-xl font-medium text-indigo-200 md:text-2xl">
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
						className="mb-3 text-indigo-400"
						aria-hidden="true"
					/>
					<p className="text-base italic leading-relaxed text-slate-200">
						{c.founderQuote}
					</p>
				</blockquote>
			</header>

			{/* ============== QUICKSTART (code-first) ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.quickstartTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.quickstartIntro}</p>
				</div>

				<div className="mt-10 space-y-4">
					{/* Install command — terminal-style */}
					<div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
						<div className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-500">
							terminal
						</div>
						<code className="block break-all font-mono text-sm text-slate-200">
							<span className="text-indigo-400">$ </span>
							{c.installCommand}
						</code>
					</div>

					<CodeCard filename="quickstart.ts" code={c.quickstartCode} />

					<p className="pt-2 text-center text-sm italic text-slate-400">
						{c.quickstartCaption}
					</p>
				</div>
			</section>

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
								<Check
									size={16}
									className="mt-0.5 shrink-0 text-indigo-400"
									aria-hidden="true"
								/>
								<span>{b}</span>
							</li>
						))}
					</ul>
					<p className="mt-6 border-l-2 border-indigo-500/40 pl-4 text-base italic text-slate-200">
						{c.whyQuote}
					</p>
				</div>
			</section>

			{/* ============== ALGOS ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.algosTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.algosIntro}</p>
				</div>
				<ul className="mt-12 grid gap-4 md:grid-cols-3">
					{c.algos.map((a) => (
						<li
							key={a.name}
							className="flex h-full flex-col rounded-xl border border-slate-800 bg-slate-900/40 p-6"
						>
							<div className="mb-2 font-mono text-xs uppercase tracking-wider text-indigo-400">
								{a.type}
							</div>
							<div className="font-display text-xl font-bold text-white">
								{a.name}
							</div>
							<p className="mt-2 text-sm text-slate-300">{a.description}</p>
							<p className="mt-3 border-t border-slate-800 pt-3 text-xs text-slate-500">
								{a.useCase}
							</p>
						</li>
					))}
				</ul>
				<p className="mt-6 text-center font-mono text-sm text-slate-400">
					{c.algosFootnote}
				</p>
			</section>

			{/* ============== RUNTIME (browser-native) ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.runtimeTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.runtimeIntro}</p>
				</div>

				{/* Pipeline pills with -> arrows */}
				<div className="mt-10 flex flex-wrap items-center justify-center gap-2">
					{c.runtime.map((r, i) => (
						<div key={r.label} className="flex items-center gap-2">
							<div
								className={`rounded-lg border px-4 py-2 ${
									i === 0
										? "border-indigo-500/40 bg-indigo-500/10 text-indigo-200"
										: "border-slate-800 bg-slate-900/40 text-slate-300"
								}`}
							>
								<div className="font-display text-sm font-bold">{r.label}</div>
								<div className="mt-0.5 text-xs text-slate-400">
									{r.description}
								</div>
							</div>
							{i < c.runtime.length - 1 && (
								<span
									className="font-mono text-slate-600"
									aria-hidden="true"
								>
									-&gt;
								</span>
							)}
						</div>
					))}
				</div>

				<p className="mx-auto mt-8 max-w-2xl rounded-lg border border-slate-800 bg-slate-900/40 p-4 text-center font-mono text-sm text-slate-300">
					{c.runtimeQuote}
				</p>
			</section>

			{/* ============== ONNX EXPORT ============== */}
			<section className="mt-24">
				<div className="rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/5 to-surface-1 p-8 md:p-12">
					<div className="flex items-start gap-4">
						<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 ring-1 ring-indigo-500/20">
							<Rocket size={22} className="text-indigo-400" />
						</div>
						<div className="flex-1">
							<h2 className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">
								{c.onnxTitle}
							</h2>
							<p className="mt-3 text-base text-slate-300">{c.onnxIntro}</p>
							<ul className="mt-6 grid gap-3 md:grid-cols-2">
								{c.onnxTargets.map((t) => (
									<li
										key={t.name}
										className="rounded-lg border border-slate-800 bg-slate-900/40 p-4"
									>
										<div className="font-display text-sm font-semibold text-white">
											{t.name}
										</div>
										<div className="mt-1 text-xs text-slate-400">
											{t.description}
										</div>
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</section>

			{/* ============== ENV INTERFACE (5 methods) ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.envTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.envIntro}</p>
				</div>
				<ul className="mx-auto mt-10 max-w-3xl space-y-2">
					{c.envMethods.map((m) => (
						<li
							key={m.signature}
							className="flex items-baseline gap-4 rounded-lg border border-slate-800 bg-slate-900/40 px-5 py-3"
						>
							<code className="shrink-0 font-mono text-sm text-indigo-400">
								{m.signature}
							</code>
							<span className="text-sm text-slate-300">{m.description}</span>
						</li>
					))}
				</ul>
				<p className="mx-auto mt-6 max-w-2xl text-center text-base italic text-slate-400">
					“{c.envQuote}”
				</p>
			</section>

			{/* ============== DEMOS ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.demosTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.demosIntro}</p>
				</div>
				<ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{c.demos.map((d, i) => (
						<li
							key={d.name}
							className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 transition hover:border-indigo-500/40"
						>
							<div className="mb-2 flex items-center gap-2">
								<div className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-500/10 ring-1 ring-indigo-500/20">
									<Boxes size={14} className="text-indigo-400" />
								</div>
								<span
									className="ml-auto font-mono text-xs text-slate-500"
									aria-hidden="true"
								>
									0{i + 1}
								</span>
							</div>
							<div className="font-display text-base font-semibold text-white">
								{d.name}
							</div>
							<div className="mt-1 text-xs text-slate-500">{d.stack}</div>
							<div className="mt-3 font-mono text-xs text-indigo-300">
								{d.algos}
							</div>
						</li>
					))}
				</ul>
			</section>

			{/* ============== PACKAGES ============== */}
			<section className="mt-24">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="font-display text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
						{c.packagesTitle}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{c.packagesIntro}</p>
				</div>
				<ul className="mt-10 grid gap-3 md:grid-cols-2">
					{c.packages.map((p) => (
						<li
							key={p.name}
							className="rounded-lg border border-slate-800 bg-slate-900/40 p-4"
						>
							<code className="font-mono text-sm font-semibold text-indigo-300">
								{p.name}
							</code>
							<p className="mt-2 text-sm text-slate-400">{p.description}</p>
						</li>
					))}
				</ul>
			</section>

			{/* ============== STATUS ============== */}
			<section className="mt-24">
				<div className="rounded-3xl border border-surface-3/60 bg-gradient-to-br from-surface-1 to-surface-2/40 p-8 md:p-12">
					<div className="flex items-start gap-4">
						<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 ring-1 ring-indigo-500/20">
							<Cpu size={22} className="text-indigo-400" />
						</div>
						<div className="flex-1">
							<h2 className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">
								{c.statusTitle}
							</h2>
							<ul className="mt-6 space-y-3">
								{c.statusBullets.map((b) => (
									<li
										key={b}
										className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
									>
										<Zap
											size={14}
											className="mt-0.5 shrink-0 text-indigo-400"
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
				<div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300">
					<Star size={12} aria-hidden="true" />
					{locale === "fr" ? "MIT · open source" : "MIT · open source"}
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
				<p className="mt-6 text-sm text-slate-500">{c.support}</p>
			</section>
		</article>
	);
}
