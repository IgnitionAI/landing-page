import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

import { leadService } from "@/service/lead.service";
import { telegramService } from "@/service/telegram.service";

/**
 * POST /api/contact
 *
 * Receives the contact form submission, persists it as a `Lead` in Azure
 * Table Storage (source: "contact-form") and fires an optional Telegram
 * notification when configured.
 *
 * Failure modes:
 *  - 400 → input validation error (Zod). Returns the issues.
 *  - 500 → backend write or notify failure (logged but the user-facing
 *          message stays generic).
 */

const ContactFormSchema = z.object({
	firstName: z.string().min(1).max(100),
	lastName: z.string().min(1).max(100),
	email: z.string().email(),
	phone: z.string().max(20).optional().or(z.literal("")),
	company: z.string().min(1).max(200),
	message: z.string().min(10).max(2000),
	locale: z.enum(["fr", "en"]).default("fr"),
});

export async function POST(request: NextRequest) {
	let payload: unknown;
	try {
		payload = await request.json();
	} catch {
		return NextResponse.json(
			{ error: "Invalid JSON body" },
			{ status: 400 },
		);
	}

	const parsed = ContactFormSchema.safeParse(payload);
	if (!parsed.success) {
		return NextResponse.json(
			{
				error: "Validation failed",
				issues: parsed.error.flatten().fieldErrors,
			},
			{ status: 400 },
		);
	}
	const { firstName, lastName, email, phone, company, message, locale } =
		parsed.data;

	// Each contact-form submission gets its own threadId so the Lead service
	// always creates a fresh row (no merge with chat threads).
	const threadId = `contact-form-${crypto.randomUUID()}`;

	try {
		const lead = await leadService.upsertLead(threadId, {
			firstName,
			lastName,
			email,
			phone: phone || undefined,
			company,
			projectDescription: message,
			source: "contact-form",
			locale,
			status: "new",
		});

		// Fire-and-forget Telegram notification — don't block the response on
		// the chat backend. If env is missing, the service is a no-op.
		void telegramService
			.sendLeadNotification({ lead, urgency: "medium" })
			.catch((err) => {
				console.error("[contact] Telegram notification failed:", err);
			});

		return NextResponse.json({
			ok: true,
			leadId: lead.id,
		});
	} catch (err) {
		console.error("[contact] Failed to persist lead:", err);
		return NextResponse.json(
			{ error: "Server error. Please email us directly." },
			{ status: 500 },
		);
	}
}
