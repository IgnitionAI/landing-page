"use client";

import { useI18n } from "@/lib/i18n/use-i18n";

/**
 * Benefits — 6 headline numbers (85%+, 99.9%, -40%, -70%, 4-8 wk, 100% RGPD).
 * Surfaces the specific metrics that were previously buried in service modals
 * (audit action A17).
 */
export default function Benefits() {
	const { t } = useI18n();

	return (
		<section className="relative py-20 md:py-28">
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				{/* Top border gradient — matches open-pro section separator */}
				<div
					className="border-t py-2"
					style={{
						borderImage:
							"linear-gradient(to right, transparent, var(--color-ignite-blue-200) 30%, var(--color-ignite-blue-200) 70%, transparent) 1",
					}}
				/>

				{/* Header */}
				<div className="mx-auto max-w-3xl pb-12 pt-8 text-center md:pb-16">
					<div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-gradient-to-r before:from-transparent before:to-ignite-blue-200/40 after:h-px after:w-8 after:bg-gradient-to-l after:from-transparent after:to-ignite-blue-200/40">
						<span className="bg-gradient-to-r from-ignite-blue-500 to-ignite-blue-200 bg-clip-text text-sm font-medium text-transparent">
							{t.benefits.eyebrow}
						</span>
					</div>
					<h2 className="animate-gradient bg-[linear-gradient(to_right,var(--color-text-primary),var(--color-ignite-blue-200),var(--color-text-primary),var(--color-amber-400),var(--color-text-primary))] bg-[length:200%_auto] bg-clip-text pb-3 font-display text-3xl font-semibold text-transparent md:text-4xl">
						{t.benefits.title}
					</h2>
				</div>

				{/* Grid 2x3 (desktop) / 1 col (mobile) */}
				<ul className="mx-auto grid max-w-sm gap-8 sm:max-w-none sm:grid-cols-2 md:gap-x-14 md:gap-y-12 lg:grid-cols-3">
					{t.benefits.items.map((item) => (
						<li key={item.label} className="text-center md:text-left">
							<div className="font-display text-4xl font-semibold text-ignite-blue-400 md:text-5xl">
								{item.stat}
							</div>
							<div className="mt-2 font-display text-base font-semibold text-text-primary">
								{item.label}
							</div>
							<p className="mt-1 text-sm text-text-muted">{item.description}</p>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
