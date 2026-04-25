"use client";

import { useI18n } from "@/lib/i18n/use-i18n";
import { Search, FlaskConical, Rocket, RefreshCw } from "lucide-react";

const ICONS = [Search, FlaskConical, Rocket, RefreshCw] as const;

/**
 * Process — 4-step timeline. Replaces the open-pro Pricing slot
 * because IgnitionAI doesn't publish public pricing (decision §9.1).
 */
export default function Process() {
	const { t } = useI18n();

	return (
		<section className="relative py-20 md:py-28">
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="mx-auto max-w-3xl pb-12 text-center md:pb-16">
					<div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-gradient-to-r before:from-transparent before:to-ignite-blue-200/40 after:h-px after:w-8 after:bg-gradient-to-l after:from-transparent after:to-ignite-blue-200/40">
						<span className="bg-gradient-to-r from-ignite-blue-500 to-ignite-blue-200 bg-clip-text text-sm font-medium text-transparent">
							{t.process.eyebrow}
						</span>
					</div>
					<h2 className="font-display text-3xl font-semibold text-text-primary md:text-4xl">
						{t.process.title}
					</h2>
				</div>

				{/* Timeline */}
				<ol className="relative mx-auto grid max-w-5xl gap-6 md:grid-cols-4">
					{/* Decorative line — desktop only */}
					<div
						className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px md:block"
						style={{
							background:
								"linear-gradient(to right, transparent, var(--color-ignite-blue-500) 20%, var(--color-ignite-blue-500) 80%, transparent)",
						}}
						aria-hidden="true"
					/>
					{t.process.steps.map((step, i) => {
						const Icon = ICONS[i % ICONS.length];
						return (
							<li
								key={step.label}
								className="relative flex flex-col items-center text-center md:items-start md:text-left"
							>
								{/* Numbered circle */}
								<div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-ignite-blue-500/30 bg-surface-1 ring-4 ring-surface-0">
									<Icon size={22} className="text-ignite-blue-400" />
									<span className="absolute -bottom-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-ignite-blue-500 font-display text-xs font-semibold text-white">
										{i + 1}
									</span>
								</div>
								<div className="mt-4 flex items-baseline gap-2">
									<h3 className="font-display text-base font-semibold text-text-primary">
										{step.label}
									</h3>
									<span className="text-xs text-ignite-blue-400">·</span>
									<span className="text-xs text-text-muted">{step.duration}</span>
								</div>
								<p className="mt-2 text-sm text-text-muted">{step.description}</p>
							</li>
						);
					})}
				</ol>
			</div>
		</section>
	);
}
