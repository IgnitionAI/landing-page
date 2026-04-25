import { ImageResponse } from "next/og";

/**
 * Generated `/icon` (PWA + browser tab fallback for the SVG favicon).
 * The actual favicon stays SVG-first via `public/favicon.svg`; this
 * generated PNG is the bitmap fallback for older browsers and PWA
 * manifests.
 */

export const runtime = "edge";
export const contentType = "image/png";
export const size = { width: 512, height: 512 };

export default function Icon() {
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				background: "#0a192f",
			}}
		>
			<svg width="380" height="380" viewBox="0 0 38 38" fill="none">
				<defs>
					<linearGradient id="ic-outer" x1="50%" y1="0%" x2="50%" y2="100%">
						<stop offset="0%" stopColor="#A5B4FC" />
						<stop offset="45%" stopColor="#6366F1" />
						<stop offset="100%" stopColor="#4338CA" />
					</linearGradient>
					<linearGradient id="ic-inner" x1="50%" y1="0%" x2="50%" y2="100%">
						<stop offset="0%" stopColor="#F8FAFC" />
						<stop offset="55%" stopColor="#C7D2FE" />
						<stop offset="100%" stopColor="#818CF8" />
					</linearGradient>
				</defs>
				<path
					d="M19 2 C 20.5 7, 26 9.5, 27.5 14.5 C 29 19.5, 27.5 24, 24.5 27 C 22.5 29, 20.5 30, 19 30 C 17.5 30, 15.5 29, 13.5 27 C 10.5 24, 9 19.5, 10.5 14.5 C 12 9.5, 17.5 7, 19 2 Z"
					fill="url(#ic-outer)"
				/>
				<path
					d="M19 9 C 20 12, 23 13.5, 23.5 16.5 C 24 19.5, 22.5 22, 20.5 23.5 C 19.5 24.2, 19 25, 19 25 C 19 25, 18.5 24.2, 17.5 23.5 C 15.5 22, 14 19.5, 14.5 16.5 C 15 13.5, 18 12, 19 9 Z"
					fill="url(#ic-inner)"
				/>
				<circle cx="19" cy="21" r="1.4" fill="#F8FAFC" />
			</svg>
		</div>,
		{ ...size },
	);
}
