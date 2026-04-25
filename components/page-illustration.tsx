/**
 * Decorative backdrop — uses the indigo radial glow SVGs shipped in the
 * design-system pack (`assets/glow-top.svg`, `assets/glow-bottom.svg`).
 * Positioned absolutely at z-index -10 behind content.
 */
export default function PageIllustration() {
	return (
		<div
			className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
			aria-hidden="true"
		>
			{/* Top-center indigo wash — imitates the hero glow in docs + landing */}
			<div
				className="absolute left-1/2 top-[-8rem] h-[40rem] w-[40rem] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
				style={{
					background:
						"radial-gradient(closest-side, var(--color-indigo-500) 0%, transparent 70%)",
				}}
			/>
			{/* Bottom-right blue wash */}
			<div
				className="absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full opacity-25 blur-3xl"
				style={{
					background:
						"radial-gradient(closest-side, var(--color-ignite-blue-500) 0%, transparent 70%)",
				}}
			/>
		</div>
	);
}
