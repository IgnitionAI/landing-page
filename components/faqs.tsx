"use client";

import { useI18n } from "@/lib/i18n/use-i18n";
import { ChevronDown } from "lucide-react";

/**
 * FAQs — native <details>/<summary> accordion (zero JS, a11y-friendly) +
 * injected FAQPage JSON-LD for rich results (audit A7 extension).
 */
export default function Faqs() {
	const { t } = useI18n();

	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: t.faqs.items.map((item) => ({
			"@type": "Question",
			name: item.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: item.answer,
			},
		})),
	};

	return (
		<section className="relative py-20 md:py-28">
			<div className="mx-auto max-w-4xl px-4 sm:px-6">
				<div className="mx-auto max-w-3xl pb-12 text-center md:pb-16">
					<div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-gradient-to-r before:from-transparent before:to-ignite-blue-200/40 after:h-px after:w-8 after:bg-gradient-to-l after:from-transparent after:to-ignite-blue-200/40">
						<span className="bg-gradient-to-r from-ignite-blue-500 to-ignite-blue-200 bg-clip-text text-sm font-medium text-transparent">
							{t.faqs.eyebrow}
						</span>
					</div>
					<h2 className="font-display text-3xl font-semibold text-text-primary md:text-4xl">
						{t.faqs.title}
					</h2>
				</div>

				<ul className="divide-y divide-surface-3/60 overflow-hidden rounded-2xl border border-surface-3/60 bg-surface-1">
					{t.faqs.items.map((item, i) => (
						<li key={i}>
							<details className="group">
								<summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left text-text-primary transition hover:bg-surface-2/50">
									<span className="font-display text-base font-medium">
										{item.question}
									</span>
									<ChevronDown
										size={18}
										className="shrink-0 text-text-muted transition-transform group-open:rotate-180"
										aria-hidden="true"
									/>
								</summary>
								<div className="px-6 pb-5 text-sm leading-relaxed text-text-muted">
									{item.answer}
								</div>
							</details>
						</li>
					))}
				</ul>
			</div>

			{/* FAQPage structured data */}
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD.
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
			/>
		</section>
	);
}
