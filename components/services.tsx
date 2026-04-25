"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n/use-i18n";
import { Database, MessageSquare, Brain, Bot } from "lucide-react";
import type { ComponentType } from "react";

type ServiceKey = "rag" | "chatbots" | "llm" | "agents";

/**
 * Design system — per-service accents (see `ignitionai-design-system/project/
 * preview/card-service.html` + README "Service accent hues").
 *   • RAG       : blue → purple
 *   • Chatbots  : green → blue
 *   • LLM       : purple → pink
 *   • Agents    : orange → red
 * Each card uses a colored-glass tint on the matching hue + emoji eyebrow.
 */
const SERVICE_META: Record<
	ServiceKey,
	{
		slug: string;
		Icon: ComponentType<{ size?: number; className?: string }>;
		emoji: string;
		// Tailwind gradient + border + icon classes (hardcoded so JIT picks them up)
		cardBg: string;
		cardBorder: string;
		cardHoverBorder: string;
		iconBg: string;
		iconColor: string;
		ctaBg: string;
		ctaHoverBg: string;
		ctaText: string;
		ctaBorder: string;
	}
> = {
	rag: {
		slug: "rag",
		Icon: Database,
		emoji: "🔮",
		cardBg: "bg-gradient-to-br from-blue-500/10 to-purple-500/10",
		cardBorder: "border-blue-500/30",
		cardHoverBorder: "hover:border-blue-400/50",
		iconBg: "bg-blue-500/20",
		iconColor: "text-blue-400",
		ctaBg: "bg-blue-500/20",
		ctaHoverBg: "hover:bg-blue-500/30",
		ctaText: "text-blue-300",
		ctaBorder: "border-blue-500/30",
	},
	chatbots: {
		slug: "agents-conversationnels",
		Icon: MessageSquare,
		emoji: "💬",
		cardBg: "bg-gradient-to-br from-green-500/10 to-blue-500/10",
		cardBorder: "border-green-500/30",
		cardHoverBorder: "hover:border-green-400/50",
		iconBg: "bg-green-500/20",
		iconColor: "text-green-400",
		ctaBg: "bg-green-500/20",
		ctaHoverBg: "hover:bg-green-500/30",
		ctaText: "text-green-300",
		ctaBorder: "border-green-500/30",
	},
	llm: {
		slug: "llm",
		Icon: Brain,
		emoji: "🧠",
		cardBg: "bg-gradient-to-br from-purple-500/10 to-pink-500/10",
		cardBorder: "border-purple-500/30",
		cardHoverBorder: "hover:border-purple-400/50",
		iconBg: "bg-purple-500/20",
		iconColor: "text-purple-400",
		ctaBg: "bg-purple-500/20",
		ctaHoverBg: "hover:bg-purple-500/30",
		ctaText: "text-purple-300",
		ctaBorder: "border-purple-500/30",
	},
	agents: {
		slug: "agents-autonomes",
		Icon: Bot,
		emoji: "🤖",
		cardBg: "bg-gradient-to-br from-orange-500/10 to-red-500/10",
		cardBorder: "border-orange-500/30",
		cardHoverBorder: "hover:border-orange-400/50",
		iconBg: "bg-orange-500/20",
		iconColor: "text-orange-400",
		ctaBg: "bg-orange-500/20",
		ctaHoverBg: "hover:bg-orange-500/30",
		ctaText: "text-orange-300",
		ctaBorder: "border-orange-500/30",
	},
};

const SERVICE_ORDER: ServiceKey[] = ["rag", "chatbots", "llm", "agents"];

export default function Services() {
	const { t, locale } = useI18n();

	return (
		<section
			id="services"
			className="relative py-24 md:py-28"
			style={{
				background: "linear-gradient(180deg, #0a192f, #1e293b)",
			}}
		>
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				{/* Section header */}
				<div className="mx-auto mb-16 max-w-3xl text-center">
					<h2 className="text-4xl font-extrabold leading-tight tracking-tighter text-white md:text-5xl">
						{t.services.title}
					</h2>
					<p className="mt-4 text-lg text-slate-300">{t.services.eyebrow}</p>
				</div>

				{/* Colored glass cards — 2×2 on desktop, per design-system */}
				<div className="grid grid-cols-1 gap-8 md:grid-cols-2">
					{SERVICE_ORDER.map((key) => {
						const svc = t.services[key];
						const m = SERVICE_META[key];
						const href = `/${locale}/services/${m.slug}`;
						return (
							<div
								key={key}
								className={`group relative overflow-hidden rounded-2xl border backdrop-blur-sm transition-all duration-300 ${m.cardBg} ${m.cardBorder} ${m.cardHoverBorder} p-8`}
							>
								{/* Head */}
								<div className="mb-4 flex items-center gap-4">
									<div className={`rounded-lg p-3 ${m.iconBg}`}>
										<m.Icon size={28} className={m.iconColor} />
									</div>
									<h3 className="flex items-center gap-2 text-2xl font-bold text-white">
										<span aria-hidden="true">{m.emoji}</span>
										{svc.title}
									</h3>
								</div>

								{/* Description */}
								<p className="mb-6 text-slate-300">{svc.shortDescription}</p>

								{/* Stat chip */}
								<div className="mb-6 inline-flex items-center rounded-full bg-slate-900/40 px-3 py-1 text-xs font-medium text-slate-300 ring-1 ring-white/10">
									{svc.stat}
								</div>

								{/* CTA */}
								<Link
									href={href}
									className={`block w-full rounded-lg border px-4 py-2 text-center text-sm font-medium transition-all ${m.ctaBg} ${m.ctaHoverBg} ${m.ctaText} ${m.ctaBorder}`}
								>
									{t.services.learnMoreCta} →
								</Link>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
