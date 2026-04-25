"use client";

import { useEffect, useState } from "react";

export type MousePosition = { x: number; y: number };

/**
 * Tracks the global mouse position, used by the Spotlight wrapper to
 * set per-card `--mouse-x` / `--mouse-y` CSS variables.
 */
export default function useMousePosition(): MousePosition {
	const [mousePosition, setMousePosition] = useState<MousePosition>({
		x: 0,
		y: 0,
	});

	useEffect(() => {
		const handle = (ev: MouseEvent) => {
			setMousePosition({ x: ev.clientX, y: ev.clientY });
		};
		window.addEventListener("mousemove", handle);
		return () => window.removeEventListener("mousemove", handle);
	}, []);

	return mousePosition;
}
