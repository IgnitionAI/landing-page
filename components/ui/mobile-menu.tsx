"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/use-i18n";

export default function MobileMenu() {
	const { t, locale } = useI18n();
	const [open, setOpen] = useState(false);
	const trigger = useRef<HTMLButtonElement>(null);
	const panel = useRef<HTMLDivElement>(null);

	// Close on outside click
	useEffect(() => {
		const onClick = (ev: MouseEvent) => {
			if (!panel.current || !trigger.current) return;
			if (
				!open ||
				panel.current.contains(ev.target as Node) ||
				trigger.current.contains(ev.target as Node)
			)
				return;
			setOpen(false);
		};
		document.addEventListener("click", onClick);
		return () => document.removeEventListener("click", onClick);
	});

	// Close on Escape
	useEffect(() => {
		const onKey = (ev: KeyboardEvent) => {
			if (ev.key === "Escape") setOpen(false);
		};
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, []);

	const localized = (path: string) => `/${locale}${path}`;

	const items = [
		{ href: `${localized("")}#services`, label: t.nav.services },
		{ href: localized("/realisations"), label: t.nav.caseStudies },
		{ href: localized("/a-propos"), label: t.nav.about },
		{ href: localized("/blog"), label: t.nav.blog },
		{ href: localized("/contact"), label: t.nav.contact },
	];

	return (
		<div className="flex md:hidden">
			<button
				ref={trigger}
				type="button"
				aria-controls="mobile-nav"
				aria-expanded={open}
				aria-label={t.nav.openMenu}
				onClick={() => setOpen((v) => !v)}
				className="inline-flex h-9 w-9 items-center justify-center rounded-md text-text-primary hover:bg-surface-2"
			>
				<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
					{open ? (
						<path d="M5.636 4.222 10 8.586l4.364-4.364 1.414 1.414L11.414 10l4.364 4.364-1.414 1.414L10 11.414l-4.364 4.364-1.414-1.414L8.586 10 4.222 5.636z" />
					) : (
						<path d="M2 4h16v2H2zM2 9h16v2H2zM2 14h16v2H2z" />
					)}
				</svg>
			</button>

			{open && (
				<div
					ref={panel}
					id="mobile-nav"
					className="absolute left-4 right-4 top-16 rounded-xl border border-surface-3 bg-surface-1/95 p-3 shadow-2xl backdrop-blur"
				>
					<ul className="flex flex-col gap-1 text-sm">
						{items.map((it) => (
							<li key={it.href}>
								<Link
									href={it.href}
									onClick={() => setOpen(false)}
									className="block rounded-md px-3 py-2 text-text-primary hover:bg-surface-2 hover:text-ignite-blue-400"
								>
									{it.label}
								</Link>
							</li>
						))}
					</ul>
				</div>
			)}
		</div>
	);
}
