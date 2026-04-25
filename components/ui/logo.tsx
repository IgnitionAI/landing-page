"use client";

import Link from "next/link";
import Image from "next/image";
import { useI18n } from "@/lib/i18n/use-i18n";

/**
 * Brand mark — the animated cyan/teal flame GIF is the canonical IgnitionAI
 * identity (per design-system README: "splashy cyan/teal water-burst").
 * Wordmark "IgnitionAI" is rendered through the blue-200 → blue-500 gradient
 * (`.gradient-wordmark`) per the design system rule.
 */
export default function Logo({ className = "" }: { className?: string }) {
	const { locale } = useI18n();
	const href = `/${locale}`;

	return (
		<Link
			href={href}
			className={`inline-flex items-center gap-2 ${className}`}
			aria-label="IgnitionAI"
		>
			<Image
				src="/ignition_flame.gif"
				alt=""
				width={48}
				height={48}
				unoptimized
				priority
				className="h-8 w-8 shrink-0 sm:h-10 sm:w-10"
			/>
			<span className="gradient-wordmark text-lg font-bold tracking-tighter sm:text-xl">
				IgnitionAI
			</span>
		</Link>
	);
}
