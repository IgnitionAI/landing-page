/**
 * JSON-LD structured data — Organization schema.
 * Injected once in the root layout. Additional `Service` and `FAQPage`
 * schemas will be added on service pages and the home FAQ section.
 *
 * Cf. MARKETING-SEO-AUDIT.md action A7.
 */
import { SUPPORT_EMAIL } from "@/lib/i18n/messages";

const BASE_URL = "https://ignitionai.fr";

const organizationSchema = {
	"@context": "https://schema.org",
	"@type": "Organization",
	name: "IgnitionAI",
	legalName: "Laimeche Salim",
	url: BASE_URL,
	logo: `${BASE_URL}/icon.png`,
	description:
		"Agence IA française spécialisée en systèmes RAG entreprise, agents conversationnels LLM et solutions IA sur mesure. 85%+ de précision, SLA 99.9%, déploiement en 4 à 8 semaines.",
	foundingDate: "2018",
	taxID: "838691459",
	address: {
		"@type": "PostalAddress",
		addressCountry: "FR",
	},
	sameAs: [
		"https://www.linkedin.com/company/ignitionai",
		"https://www.github.com/IgnitionAI",
	],
	contactPoint: {
		"@type": "ContactPoint",
		contactType: "sales",
		email: SUPPORT_EMAIL,
		areaServed: ["FR", "EU"],
		availableLanguage: ["French", "English"],
	},
	knowsAbout: [
		"Retrieval Augmented Generation",
		"Large Language Models",
		"Conversational AI",
		"AI agents",
		"Enterprise AI consulting",
		"GDPR compliant AI",
	],
};

const websiteSchema = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	name: "IgnitionAI",
	url: BASE_URL,
	inLanguage: ["fr-FR", "en-US"],
	publisher: {
		"@type": "Organization",
		name: "IgnitionAI",
	},
};

export default function StructuredData() {
	return (
		<>
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires inline script injection.
				dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
			/>
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires inline script injection.
				dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
			/>
		</>
	);
}
