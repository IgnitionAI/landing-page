import { redirect } from "next/navigation";

/**
 * Defensive fallback. The real work happens in `middleware.ts` which
 * redirects `/` to `/fr` (or `/en` via Accept-Language). This file exists
 * so the app still redirects correctly if middleware is bypassed during
 * local debugging or an edge runtime failure.
 */
export default function RootPage() {
	redirect("/fr");
}
