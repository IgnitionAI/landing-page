"use client";

import { Globe } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n/use-i18n";
import type { Locale } from "@/lib/i18n/messages";

/**
 * Switches the UI locale AND navigates to the equivalent URL on the other
 * locale. Keeps the i18n context and the URL in sync — required so that
 * server-side metadata, canonical/hreflang, and the `x-locale` header all
 * agree with what the user sees.
 */
export default function LanguageToggle() {
	const { t, locale, setLocale } = useI18n();
	const pathname = usePathname();
	const router = useRouter();

	const swap = () => {
		const next: Locale = locale === "en" ? "fr" : "en";
		setLocale(next);
		// Replace the /fr or /en prefix in place and navigate.
		const nextPath = pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${next}`);
		router.push(nextPath);
	};

	return (
		<button
			type="button"
			onClick={swap}
			aria-label={t.nav.switchToOther}
			className="inline-flex h-8 items-center gap-1.5 rounded-full border border-surface-3/60 bg-surface-1/60 px-2.5 text-xs font-medium text-text-muted transition hover:border-ignite-blue-500/40 hover:bg-surface-2 hover:text-ignite-blue-400"
		>
			<Globe size={14} />
			<span>{t.nav.toggleLabel}</span>
		</button>
	);
}
