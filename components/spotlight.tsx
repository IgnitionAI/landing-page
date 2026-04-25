"use client";

import { useEffect, useRef, useState } from "react";
import useMousePosition from "@/utils/useMousePosition";

type SpotlightProps = {
	children: React.ReactNode;
	className?: string;
};

/**
 * Wraps a grid of children and sets `--mouse-x` / `--mouse-y` CSS variables
 * on each direct child so they can render a radial gradient that tracks the
 * cursor. Adapted from Open PRO (cruip) spotlight pattern.
 */
export default function Spotlight({
	children,
	className = "",
}: SpotlightProps) {
	const containerRef = useRef<HTMLDivElement>(null);
	const mousePosition = useMousePosition();
	const mouse = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
	const containerSize = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
	const [boxes, setBoxes] = useState<Array<HTMLElement>>([]);

	useEffect(() => {
		if (containerRef.current) {
			setBoxes(
				Array.from(containerRef.current.children).map((el) => el as HTMLElement),
			);
		}
	}, []);

	useEffect(() => {
		const initContainer = () => {
			if (containerRef.current) {
				containerSize.current.w = containerRef.current.offsetWidth;
				containerSize.current.h = containerRef.current.offsetHeight;
			}
		};
		initContainer();
		window.addEventListener("resize", initContainer);
		return () => window.removeEventListener("resize", initContainer);
	}, [boxes]);

	useEffect(() => {
		if (!containerRef.current) return;
		const rect = containerRef.current.getBoundingClientRect();
		const { w, h } = containerSize.current;
		const x = mousePosition.x - rect.left;
		const y = mousePosition.y - rect.top;
		const inside = x < w && x > 0 && y < h && y > 0;
		if (!inside) return;
		mouse.current.x = x;
		mouse.current.y = y;
		for (const box of boxes) {
			const boxRect = box.getBoundingClientRect();
			const boxX = -(boxRect.left - rect.left) + mouse.current.x;
			const boxY = -(boxRect.top - rect.top) + mouse.current.y;
			box.style.setProperty("--mouse-x", `${boxX}px`);
			box.style.setProperty("--mouse-y", `${boxY}px`);
		}
	}, [mousePosition, boxes]);

	return (
		<div className={className} ref={containerRef}>
			{children}
		</div>
	);
}
