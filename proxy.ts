import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["fr", "en"] as const;
type Locale = (typeof LOCALES)[number];
const DEFAULT_LOCALE: Locale = "fr";

function detectLocale(req: NextRequest): Locale {
	const accept = req.headers.get("accept-language") ?? "";
	const first = accept.split(",")[0]?.trim().toLowerCase() ?? "";
	if (first.startsWith("en")) return "en";
	return DEFAULT_LOCALE;
}

function pathLocale(pathname: string): Locale | null {
	const segment = pathname.split("/")[1];
	return LOCALES.includes(segment as Locale) ? (segment as Locale) : null;
}

export function proxy(req: NextRequest) {
	const { pathname, search } = req.nextUrl;
	const currentLocale = pathLocale(pathname);

	// Path already has a valid locale — just pass through, tag the locale header for
	// the server layout so <html lang> can be set correctly on SSR.
	if (currentLocale) {
		const res = NextResponse.next();
		res.headers.set("x-locale", currentLocale);
		res.headers.set("x-pathname", pathname);
		return res;
	}

	// No locale in path — redirect to the preferred locale.
	const locale = detectLocale(req);
	const url = req.nextUrl.clone();
	url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
	url.search = search;
	return NextResponse.redirect(url);
}

export const config = {
	// Skip API routes, Next internals, dynamically generated metadata routes
	// (`/icon`, `/apple-icon`, `/opengraph-image`, `/twitter-image`, `/sitemap.xml`,
	// `/robots.txt`), and any file with an extension (favicon.svg, fonts, etc.).
	matcher: [
		"/((?!api|_next|icon|apple-icon|opengraph-image|twitter-image|sitemap\\.xml|robots\\.txt|.*\\..*).*)",
	],
};
