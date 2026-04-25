"use client";

import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
	type ReactNode,
} from "react";
import { messages, type Locale, type Messages } from "./messages";

type I18nContextType = {
	locale: Locale;
	setLocale: (locale: Locale) => void;
	t: Messages;
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({
	children,
	initialLocale = "fr",
}: {
	children: ReactNode;
	initialLocale?: Locale;
}) {
	const [locale, setLocaleState] = useState<Locale>(initialLocale);

	// Keep <html lang> in sync with the active locale. Root layout sets it
	// correctly on SSR via middleware, this covers client-side toggles.
	useEffect(() => {
		if (typeof document !== "undefined") {
			document.documentElement.lang = locale;
		}
	}, [locale]);

	const setLocale = useCallback((next: Locale) => {
		setLocaleState(next);
	}, []);

	const value = useMemo(
		() => ({
			locale,
			setLocale,
			t: messages[locale],
		}),
		[locale, setLocale],
	);

	return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
	const context = useContext(I18nContext);
	if (!context) {
		throw new Error("useI18n must be used within I18nProvider");
	}
	return context;
}
