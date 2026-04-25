"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { useI18n } from "@/lib/i18n/use-i18n";

/**
 * Contact form — POSTs to `/api/contact` which persists the submission as
 * a Lead in Azure Table Storage (source: "contact-form") and triggers an
 * optional Telegram notification.
 */
export default function ContactForm() {
	const { t, locale } = useI18n();
	const [isSubmitting, setSubmitting] = useState(false);
	const [isSuccess, setSuccess] = useState(false);
	const [errorMsg, setErrorMsg] = useState<string | null>(null);
	const [form, setForm] = useState({
		firstName: "",
		lastName: "",
		email: "",
		phone: "",
		company: "",
		message: "",
	});

	const update =
		(key: keyof typeof form) =>
		(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
			setForm((prev) => ({ ...prev, [key]: e.target.value }));
		};

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setSubmitting(true);
		setErrorMsg(null);
		try {
			const res = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ ...form, locale }),
			});
			if (!res.ok) {
				const data = await res.json().catch(() => ({}));
				const fallback =
					locale === "fr"
						? "Erreur serveur. Réessayez ou contactez-nous par email."
						: "Server error. Please retry or email us directly.";
				throw new Error(data.error ?? fallback);
			}
			setForm({
				firstName: "",
				lastName: "",
				email: "",
				phone: "",
				company: "",
				message: "",
			});
			setSuccess(true);
			setTimeout(() => setSuccess(false), 5000);
		} catch (err) {
			console.error("[contact-form] submit failed:", err);
			setErrorMsg(
				err instanceof Error
					? err.message
					: locale === "fr"
						? "Erreur inconnue."
						: "Unknown error.",
			);
		} finally {
			setSubmitting(false);
		}
	};

	const inputCls =
		"w-full rounded-lg border border-surface-3 bg-surface-1 px-3 py-2 text-sm text-text-primary placeholder:text-text-subtle focus:border-ignite-blue-500/50 focus:outline-none focus:ring-2 focus:ring-ignite-blue-500/20";
	const labelCls = "mb-1 block text-xs font-medium text-text-muted";

	return (
		<form onSubmit={handleSubmit} className="space-y-4">
			<div className="grid gap-4 sm:grid-cols-2">
				<div>
					<label htmlFor="firstName" className={labelCls}>
						{t.contact.firstName}
					</label>
					<input
						id="firstName"
						name="firstName"
						type="text"
						required
						value={form.firstName}
						onChange={update("firstName")}
						placeholder={t.contact.firstNamePlaceholder}
						className={inputCls}
					/>
				</div>
				<div>
					<label htmlFor="lastName" className={labelCls}>
						{t.contact.lastName}
					</label>
					<input
						id="lastName"
						name="lastName"
						type="text"
						required
						value={form.lastName}
						onChange={update("lastName")}
						placeholder={t.contact.lastNamePlaceholder}
						className={inputCls}
					/>
				</div>
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				<div>
					<label htmlFor="email" className={labelCls}>
						{t.contact.email}
					</label>
					<input
						id="email"
						name="email"
						type="email"
						required
						value={form.email}
						onChange={update("email")}
						placeholder={t.contact.emailPlaceholder}
						className={inputCls}
					/>
				</div>
				<div>
					<label htmlFor="phone" className={labelCls}>
						{t.contact.phone}
					</label>
					<input
						id="phone"
						name="phone"
						type="tel"
						value={form.phone}
						onChange={update("phone")}
						placeholder={t.contact.phonePlaceholder}
						className={inputCls}
					/>
				</div>
			</div>

			<div>
				<label htmlFor="company" className={labelCls}>
					{t.contact.company}
				</label>
				<input
					id="company"
					name="company"
					type="text"
					required
					value={form.company}
					onChange={update("company")}
					placeholder={t.contact.companyPlaceholder}
					className={inputCls}
				/>
			</div>

			<div>
				<label htmlFor="message" className={labelCls}>
					{t.contact.message}
				</label>
				<textarea
					id="message"
					name="message"
					required
					rows={5}
					value={form.message}
					onChange={update("message")}
					placeholder={t.contact.messagePlaceholder}
					className={`${inputCls} resize-none`}
				/>
			</div>

			<button
				type="submit"
				disabled={isSubmitting}
				className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-t from-ignite-blue-600 to-ignite-blue-500 px-5 py-3 text-sm font-medium text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] transition hover:from-ignite-blue-700 hover:to-ignite-blue-600 disabled:opacity-60"
			>
				{isSubmitting ? (
					<span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
				) : (
					<>
						<Send size={14} />
						{t.contact.submit}
					</>
				)}
			</button>

			{isSuccess && (
				<p className="rounded-lg border border-ignite-blue-500/20 bg-ignite-blue-500/10 p-3 text-center text-sm text-ignite-blue-200">
					{t.contact.success}
				</p>
			)}

			{errorMsg && (
				<p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-center text-sm text-red-300">
					{errorMsg}
				</p>
			)}
		</form>
	);
}
