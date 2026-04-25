"use client";

import { Quote } from "lucide-react";
import { useI18n } from "@/lib/i18n/use-i18n";

/**
 * Testimonials — 3-card grid. Empty entries (no quote) render a muted
 * "slot" card so the designer/team can see where a real quote needs to go.
 * Audit action A13.
 */
export default function Testimonials() {
	const { t } = useI18n();

	return (
		<section className="relative py-20 md:py-28">
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="mx-auto max-w-3xl pb-12 text-center md:pb-16">
					<div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-gradient-to-r before:from-transparent before:to-ignite-blue-200/40 after:h-px after:w-8 after:bg-gradient-to-l after:from-transparent after:to-ignite-blue-200/40">
						<span className="bg-gradient-to-r from-ignite-blue-500 to-ignite-blue-200 bg-clip-text text-sm font-medium text-transparent">
							{t.testimonials.eyebrow}
						</span>
					</div>
					<h2 className="font-display text-3xl font-semibold text-text-primary md:text-4xl">
						{t.testimonials.title}
					</h2>
				</div>

				<ul className="grid gap-6 md:grid-cols-3">
					{t.testimonials.items.map((item, i) => {
						const empty = !item.quote;
						return (
							<li
								key={i}
								className={`relative flex h-full flex-col rounded-2xl border p-6 ${
									empty
										? "border-dashed border-surface-3/60 bg-surface-1/40 text-text-subtle"
										: "border-surface-3/60 bg-surface-1 text-text-primary"
								}`}
							>
								<Quote
									size={20}
									className={empty ? "text-text-subtle" : "text-ignite-blue-400"}
									aria-hidden="true"
								/>
								{empty ? (
									<p className="mt-4 flex-1 text-sm italic">
										{t.testimonials.emptySlot}
									</p>
								) : (
									<blockquote className="mt-4 flex-1 text-sm leading-relaxed">
										“{item.quote}”
									</blockquote>
								)}
								<div className="mt-6 border-t border-surface-3/60 pt-4 text-xs">
									{item.author && (
										<div className="font-semibold text-text-primary">{item.author}</div>
									)}
									{item.company && (
										<div className="text-text-muted">{item.company}</div>
									)}
								</div>
							</li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
