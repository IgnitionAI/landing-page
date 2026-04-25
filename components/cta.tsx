"use client";

import Link from "next/link";
import { ArrowRight, Mail, MessageSquare } from "lucide-react";
import { useI18n } from "@/lib/i18n/use-i18n";
import { SUPPORT_EMAIL } from "@/lib/i18n/messages";

/**
 * Final CTA section — landing's last call-to-action.
 *
 * The Sophie chat (ContactChat) used to live here but the chat's internal
 * `scrollIntoView` on mount was force-scrolling the whole page to this
 * section every time someone landed on /fr#contact (or even just /fr after
 * the chat mounted). It is now isolated on the dedicated /contact page
 * (`#chat` anchor) where it can scroll its own container without hijacking
 * the parent document.
 */
export default function Cta() {
	const { t, locale } = useI18n();

	return (
		<section id="contact" className="relative overflow-hidden py-20 md:py-28">
			{/* Soft brand wash */}
			<div
				className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3"
				style={{
					background:
						"radial-gradient(ellipse at bottom, var(--color-ignite-blue-500) 0%, transparent 55%), radial-gradient(ellipse at 30% 60%, var(--color-indigo-500) 0%, transparent 45%)",
					opacity: 0.18,
				}}
				aria-hidden="true"
			/>

			<div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
				<div className="text-center">
					<h2 className="gradient-headline animate-gradient pb-4 text-3xl font-extrabold tracking-tighter md:text-5xl">
						{t.cta.title}
					</h2>
					<p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
						{t.cta.subtitle}
					</p>

					{/* Primary CTAs */}
					<div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
						<Link
							href={`/${locale}/contact`}
							className="btn-primary group inline-flex items-center justify-center gap-1.5 rounded-lg px-7 py-3.5 text-sm font-semibold"
						>
							{t.cta.primary}
							<ArrowRight
								size={14}
								className="transition-transform group-hover:translate-x-0.5"
								aria-hidden="true"
							/>
						</Link>
						<a
							href={`mailto:${SUPPORT_EMAIL}`}
							className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/5"
						>
							<Mail size={16} aria-hidden="true" />
							{t.cta.secondary}
						</a>
					</div>

					{/* Tertiary — link to dedicated chat page (no embed) */}
					<p className="mt-6 text-sm text-slate-400">
						<Link
							href={`/${locale}/contact#chat`}
							className="inline-flex items-center gap-1.5 transition hover:text-ignite-blue-400"
						>
							<MessageSquare size={14} aria-hidden="true" />
							{t.cta.chatLink}
							<span aria-hidden="true">→</span>
						</Link>
					</p>
				</div>
			</div>
		</section>
	);
}
