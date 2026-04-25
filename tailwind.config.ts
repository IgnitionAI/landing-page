/**
 * Tailwind v4 uses CSS-first configuration.
 * All design tokens (colors, typography, animations) are declared in
 * `app/globals.css` inside the `@theme {}` block.
 *
 * This file is intentionally minimal and kept only for tooling that
 * expects a config path (some editors/plugins). Tailwind v4 will read
 * the @theme from CSS regardless.
 *
 * Source of truth: app/globals.css
 * Design decisions: RESTRUCTURE-PLAN.md §9.2
 */
import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./content/**/*.{md,mdx}",
	],
};

export default config;
