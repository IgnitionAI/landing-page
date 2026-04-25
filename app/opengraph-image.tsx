import { ImageResponse } from "next/og";

/**
 * Default OG image for the whole site — generated at request time by
 * `@vercel/og` (renders the JSX below to a 1200×630 PNG via Satori).
 *
 * Anything that imports `metadata` from a route can override this with its
 * own `openGraph.images` — but every route inherits this one as a fallback,
 * so social previews always have a real PNG to serve (LinkedIn, Twitter,
 * Slack…).
 *
 * Constraints (Satori):
 *   - inline styles only (no Tailwind class application here)
 *   - hex colors, no CSS variables
 *   - flex layout, no grid
 *   - `tw=""` Tailwind shorthand is allowed but we use plain style for clarity
 */

export const runtime = "edge";
export const contentType = "image/png";
export const size = { width: 1200, height: 630 };
export const alt = "IgnitionAI — Agence IA sur mesure";

export default async function OpengraphImage() {
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				background: "linear-gradient(135deg, #0a192f 0%, #112240 60%, #1e293b 100%)",
				fontFamily: "Inter, system-ui, sans-serif",
				color: "#f1f5f9",
				padding: "70px 80px",
				position: "relative",
			}}
		>
			{/* Decorative indigo wash top-left */}
			<div
				style={{
					position: "absolute",
					top: -120,
					left: -120,
					width: 520,
					height: 520,
					borderRadius: 9999,
					background:
						"radial-gradient(closest-side, rgba(99,102,241,0.45) 0%, rgba(99,102,241,0) 70%)",
				}}
			/>

			{/* Decorative blue wash bottom-right */}
			<div
				style={{
					position: "absolute",
					bottom: -160,
					right: -100,
					width: 460,
					height: 460,
					borderRadius: 9999,
					background:
						"radial-gradient(closest-side, rgba(59,130,246,0.35) 0%, rgba(59,130,246,0) 70%)",
				}}
			/>

			{/* Top row: logo + brand */}
			<div
				style={{
					display: "flex",
					alignItems: "center",
					gap: 24,
					zIndex: 1,
				}}
			>
				<svg
					width="96"
					height="96"
					viewBox="0 0 38 38"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<defs>
						<linearGradient
							id="og-flame-outer"
							x1="50%"
							y1="0%"
							x2="50%"
							y2="100%"
						>
							<stop offset="0%" stopColor="#A5B4FC" />
							<stop offset="45%" stopColor="#6366F1" />
							<stop offset="100%" stopColor="#4338CA" />
						</linearGradient>
						<linearGradient
							id="og-flame-inner"
							x1="50%"
							y1="0%"
							x2="50%"
							y2="100%"
						>
							<stop offset="0%" stopColor="#F8FAFC" />
							<stop offset="55%" stopColor="#C7D2FE" />
							<stop offset="100%" stopColor="#818CF8" />
						</linearGradient>
					</defs>
					<path
						d="M19 2 C 20.5 7, 26 9.5, 27.5 14.5 C 29 19.5, 27.5 24, 24.5 27 C 22.5 29, 20.5 30, 19 30 C 17.5 30, 15.5 29, 13.5 27 C 10.5 24, 9 19.5, 10.5 14.5 C 12 9.5, 17.5 7, 19 2 Z"
						fill="url(#og-flame-outer)"
					/>
					<path
						d="M19 9 C 20 12, 23 13.5, 23.5 16.5 C 24 19.5, 22.5 22, 20.5 23.5 C 19.5 24.2, 19 25, 19 25 C 19 25, 18.5 24.2, 17.5 23.5 C 15.5 22, 14 19.5, 14.5 16.5 C 15 13.5, 18 12, 19 9 Z"
						fill="url(#og-flame-inner)"
					/>
					<circle cx="19" cy="21" r="1.4" fill="#F8FAFC" />
				</svg>

				<div
					style={{
						fontSize: 64,
						fontWeight: 700,
						letterSpacing: "-0.02em",
						background: "linear-gradient(90deg, #bfdbfe, #3b82f6)",
						backgroundClip: "text",
						color: "transparent",
					}}
				>
					IgnitionAI
				</div>
			</div>

			{/* Headline */}
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					gap: 18,
					zIndex: 1,
					maxWidth: 980,
				}}
			>
				<div
					style={{
						fontSize: 72,
						fontWeight: 800,
						lineHeight: 1.05,
						letterSpacing: "-0.025em",
						color: "#f1f5f9",
					}}
				>
					Agence IA sur mesure
				</div>
				<div
					style={{
						fontSize: 30,
						fontWeight: 400,
						lineHeight: 1.3,
						color: "#cbd5e1",
					}}
				>
					RAG entreprise · Agents LLM · 85%+ précision · SLA 99.9% · Hébergé en
					France
				</div>
			</div>

			{/* Bottom flame accent bar */}
			<div
				style={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					zIndex: 1,
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: 16,
						fontSize: 22,
						color: "#94a3b8",
					}}
				>
					<span style={{ fontFamily: "monospace" }}>ignitionai.fr</span>
					<span style={{ color: "#475569" }}>·</span>
					<span>BNP · Sanofi · Deloitte · Brevo</span>
				</div>
				<div
					style={{
						width: 200,
						height: 6,
						borderRadius: 6,
						background:
							"linear-gradient(90deg, #6366f1 0%, #3b82f6 50%, #93c5fd 100%)",
					}}
				/>
			</div>
		</div>,
		{
			...size,
		},
	);
}
