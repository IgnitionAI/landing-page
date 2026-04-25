/**
 * IgnitionRAG product page content.
 *
 * Source: chunks retrieved from the live `IgnitionRAG Docs` collection on
 * 2026-04-25 (collection id 31ab1679-da12-4d09-8d3a-7fa3683f75d2) — pulled
 * via the `rag.retrieve` MCP node. Direct verbatim phrases are quoted.
 *
 * Bilingual parity: every key in `fr` MUST exist in `en`. Type-checked.
 */

type Cta = { label: string; href: string; external?: boolean };

type StackBlock = { name: string; description: string };
type PipelineStep = { label: string; description: string };
type ComparisonRow = { against: string; quote: string };
type Plan = {
	name: string;
	price: string;
	tagline: string;
	bullets: string[];
	highlight?: boolean;
	cta: Cta;
};
type Step = { number: number; title: string; description: string };
type Metric = { value: string; label: string };

export type IgnitionragContent = {
	eyebrow: string;
	title: string;
	tagline: string;
	subtitle: string;
	heroCtas: { primary: Cta; secondary: Cta };
	tagline2: string; // founder hook quote

	stackTitle: string;
	stackIntro: string;
	stack: StackBlock[];

	pipelineTitle: string;
	pipelineIntro: string;
	pipeline: PipelineStep[];

	comparisonTitle: string;
	comparisons: ComparisonRow[];

	byokTitle: string;
	byokIntro: string;
	byokProviders: string[];
	byokQuote: string;

	decisionTitle: string;
	decisionIntro: string;
	decisionFeatures: string[];
	decisionMetrics: Metric[];

	stepsTitle: string;
	stepsIntro: string;
	steps: Step[];

	plansTitle: string;
	plansIntro: string;
	plans: Plan[];
	plansFootnote: string;

	codeTitle: string;
	codeIntro: string;
	codeSnippet: string;

	securityTitle: string;
	securityBullets: string[];

	finalCtaTitle: string;
	finalCtaSubtitle: string;
	finalCtas: { primary: Cta; secondary: Cta };
	support: string;
};

const SIGNUP_URL = "https://ignitionrag.com/fr/sign-up";
const DOCS_URL = "https://ignitionrag.com/fr/docs";
const SIGNUP_URL_EN = "https://ignitionrag.com/en/sign-up";
const DOCS_URL_EN = "https://ignitionrag.com/en/docs";

export const ignitionragContent: { fr: IgnitionragContent; en: IgnitionragContent } = {
	fr: {
		eyebrow: "Produit IgnitionAI",
		title: "IgnitionRAG",
		tagline: "Le backend IA administrable pour vos documents et agents",
		subtitle:
			"API pour les devs, dashboard pour les équipes métier, BYOK sans commission. Passez du POC à la production en quelques minutes.",
		heroCtas: {
			primary: { label: "Commencer gratuitement", href: SIGNUP_URL, external: true },
			secondary: { label: "Lire la documentation", href: DOCS_URL, external: true },
		},
		tagline2:
			"Construit par un ingénieur IA qui a assemblé trop de stacks pour BNP Paribas, Sanofi, Brevo et Suez. IgnitionRAG, c'est le backend qu'on aurait aimé avoir.",

		stackTitle: "Une stack complète sous un seul toit",
		stackIntro:
			"Plus besoin d'assembler sept outils pour faire tourner un agent RAG en production. Tout est piloté depuis un seul dashboard.",
		stack: [
			{ name: "LLM", description: "OpenAI, Anthropic, Mistral, Azure, Llama — votre clé, zéro commission." },
			{ name: "Embeddings", description: "Pipeline d'embedding intégré, multimodal natif." },
			{ name: "Vector DB", description: "Stockage dédié par collection, isolé par tenant." },
			{ name: "Reranking", description: "Hybride vectoriel + BM25 + reranking, baked-in." },
			{ name: "Agents", description: "LLM Chat, Structured Output, Streaming, Agent — 4 nodes prêts à l'emploi." },
			{ name: "Workflows", description: "Builder no-code, 12 nodes RAG, triggers, MCP custom." },
			{ name: "Widgets", description: "Chat, formulaire, webhook, button — embarquables sur n'importe quel site." },
		],

		pipelineTitle: "Le pipeline RAG en 4 étapes",
		pipelineIntro:
			"Le pipeline RAG d'IgnitionRAG se compose de quatre étapes principales — chacune observable, A/B-testable et configurable.",
		pipeline: [
			{ label: "Requête", description: "L'utilisateur pose sa question." },
			{
				label: "Amélioration de la requête",
				description: "Réécriture, HyDE, multi-query — la bonne stratégie selon le preset (BALANCED, PRECISION, RECALL, SPEED).",
			},
			{ label: "Recherche", description: "Hybride vectorielle + BM25, top-K configurable, score threshold ajustable." },
			{ label: "Reranking", description: "Reranker dédié, scores et citations renvoyés au client." },
		],

		comparisonTitle: "Pourquoi pas un autre setup ?",
		comparisons: [
			{
				against: "vs un chatbot classique",
				quote:
					"Un chatbot classique suit des scripts prédéfinis ou répond de mémoire sans sources. IgnitionRAG cherche dans vos documents en temps réel pour répondre avec des informations précises et sourcées.",
			},
			{
				against: "vs une prestation ESN",
				quote:
					"Les ESN vendent un projet sur mesure à 50 000 – 200 000 €, livré en plusieurs mois. IgnitionRAG délivre le même résultat en self-serve à partir de 99 €/mois, parce que la plateforme automatise 90 % du travail : ingestion, pipeline RAG, déploiement, observabilité. Vous gardez la main sur vos données, vos clés, et vous pouvez arrêter quand vous voulez.",
			},
		],

		byokTitle: "BYOK natif — vos clés, pas notre marge",
		byokIntro:
			"Compatible avec votre fournisseur LLM, zéro commission. Vous payez les providers directement.",
		byokProviders: [
			"OpenAI",
			"Anthropic",
			"Google Gemini",
			"Azure OpenAI",
			"Mistral",
			"Meta (Llama)",
			"Hugging Face",
			"Ollama",
		],
		byokQuote:
			"Vos requêtes ne passent pas par nos comptes. On ne s'intercale jamais entre vous et le modèle.",

		decisionTitle: "Pour les décideurs — ROI, coûts, audit",
		decisionIntro:
			"Dashboards de ROI, audit logs RGPD, gouvernance RBAC, traçabilité complète. Des métriques de production, pas des promesses.",
		decisionFeatures: [
			"Recherche hybride vectorielle + BM25 + reranking",
			"Multimodal natif : recherche croisée texte ↔ images",
			"Enrichissement LLM post-ingestion (résumés, entités, tags)",
			"MCP natif — vos agents peuvent invoquer des tools custom",
			"Infra auto-hébergeable (Docker Compose, VPS ou on-premise)",
			"Conformité RGPD, données en France, BYOK obligatoire",
		],
		decisionMetrics: [
			{ value: "12 487", label: "Requêtes / 30 j (exemple compte Pro)" },
			{ value: "84 €", label: "Coût LLM facturé en BYOK" },
			{ value: "94%", label: "Satisfaction mesurée" },
		],

		stepsTitle: "Démarrer en 6 étapes",
		stepsIntro: "Suivez ces 6 étapes et vous serez opérationnel en quelques minutes.",
		steps: [
			{ number: 1, title: "Connecter son IA", description: "Configurez votre clé LLM (BYOK)." },
			{ number: 2, title: "Importer ses données", description: "Documents, pages web, datasets — 3 modes d'import." },
			{ number: 3, title: "Chat rapide", description: "Posez votre première question, recevez une réponse sourcée." },
			{ number: 4, title: "Créer un agent", description: "Un assistant IA personnalisé qui connaît vos documents." },
			{ number: 5, title: "Chat agent + MCP", description: "Outils connectés via MCP — l'agent peut agir, pas juste répondre." },
			{ number: 6, title: "Suivi des conversations", description: "Analytics, historique, traces d'exécution." },
		],

		plansTitle: "Tarifs simples, BYOK partout",
		plansIntro:
			"Vous payez la plateforme, vous payez les LLM directement aux providers. Aucune commission cachée, vous arrêtez quand vous voulez.",
		plans: [
			{
				name: "Gratuit",
				price: "0 €/mois",
				tagline: "Pour tester",
				bullets: ["1 collection", "50 documents", "1 workflow", "100 exécutions/mois"],
				cta: { label: "Commencer", href: SIGNUP_URL, external: true },
			},
			{
				name: "Pro",
				price: "99 €/mois",
				tagline: "Le plus populaire",
				bullets: [
					"15 collections",
					"2 000 documents",
					"20 workflows",
					"5 000 exécutions/mois",
					"5 serveurs MCP",
					"Tous les déclencheurs",
					"Accès API + SDK",
					"1 utilisateur (solo)",
				],
				highlight: true,
				cta: { label: "Choisir Pro", href: `${SIGNUP_URL}?plan=pro`, external: true },
			},
			{
				name: "Scale",
				price: "399 €/mois",
				tagline: "Pour les équipes",
				bullets: [
					"50 collections",
					"10 000 documents",
					"100 workflows",
					"50 000 exécutions/mois",
					"50 serveurs MCP",
					"Tous les déclencheurs",
					"Accès API + SDK",
					"15 membres",
					"Support prioritaire",
				],
				cta: { label: "Choisir Scale", href: `${SIGNUP_URL}?plan=scale`, external: true },
			},
			{
				name: "Enterprise",
				price: "Sur devis",
				tagline: "On-prem, SSO, SLA",
				bullets: [
					"Collections illimitées",
					"Déploiement dédié",
					"SLA contractuel",
					"SSO SAML",
					"Audit logs avancés",
				],
				cta: { label: "Contacter l'équipe", href: "mailto:sa.laimeche@ignitionai.fr" },
			},
		],
		plansFootnote: "Abonnements mensuels, facturation en euros HT par Stripe. Tarifs révisables avec préavis de 30 jours.",

		codeTitle: "SDK TypeScript — 5 lignes pour démarrer",
		codeIntro:
			"Le SDK officiel `@ignitionai/sdk` propose 4 modes d'utilisation. Voici le mode RAG Chat, le plus rapide à intégrer.",
		codeSnippet: `import { IgnitionAI } from '@ignitionai/sdk';

const client = new IgnitionAI({
  apiKey: 'ign_votre_cle_api',
});

const response = await client.chat.send({
  collectionId: 'votre-collection-id',
  query: "Qu'est-ce que le RAG ?",
});

console.log(response.answer);
console.log(\`Sources : \${response.sources.length}\`);`,

		securityTitle: "Sécurité, RGPD, souveraineté",
		securityBullets: [
			"Vos documents et leurs vecteurs sont stockés dans une collection dédiée — jamais mélangés avec ceux d'autres clients.",
			"Aucun modèle entraîné sur vos données.",
			"LLM appelés via vos clés en BYOK — vos requêtes ne passent pas par nos comptes.",
			"Hébergement en France, conforme RGPD.",
			"Option on-premise disponible pour les enterprises.",
		],

		finalCtaTitle: "Prêt à brancher votre première collection ?",
		finalCtaSubtitle:
			"Le plan gratuit suffit pour tester sur 50 documents. Pas de carte bancaire pour démarrer.",
		finalCtas: {
			primary: { label: "Commencer gratuitement", href: SIGNUP_URL, external: true },
			secondary: { label: "Lire la documentation", href: DOCS_URL, external: true },
		},
		support: "Une question ? Écrivez à support@ignitionrag.com.",
	},

	en: {
		eyebrow: "IgnitionAI product",
		title: "IgnitionRAG",
		tagline: "Production-grade RAG, without six months of assembly",
		subtitle:
			"API for devs, dashboard for ops, BYOK with zero commission. Ship from POC to production in minutes.",
		heroCtas: {
			primary: { label: "Start for free", href: SIGNUP_URL_EN, external: true },
			secondary: { label: "Read the docs", href: DOCS_URL_EN, external: true },
		},
		tagline2:
			"Built by an AI engineer who assembled too many stacks for BNP Paribas, Sanofi, Brevo and Suez. IgnitionRAG is the backend we wish we had.",

		stackTitle: "A complete stack under one roof",
		stackIntro:
			"No more bolting seven tools together to run a production RAG agent. Everything is driven from a single dashboard.",
		stack: [
			{ name: "LLM", description: "OpenAI, Anthropic, Mistral, Azure, Llama — your key, zero commission." },
			{ name: "Embeddings", description: "Built-in embedding pipeline, native multimodal." },
			{ name: "Vector DB", description: "Per-collection storage, tenant-isolated." },
			{ name: "Reranking", description: "Hybrid vector + BM25 + reranker, baked-in." },
			{ name: "Agents", description: "LLM Chat, Structured Output, Streaming, Agent — 4 ready-to-use nodes." },
			{ name: "Workflows", description: "No-code builder, 12 RAG nodes, triggers, custom MCP." },
			{ name: "Widgets", description: "Chat, form, webhook, button — embeddable on any site." },
		],

		pipelineTitle: "The 4-step RAG pipeline",
		pipelineIntro:
			"IgnitionRAG's RAG pipeline is made of four core stages — each observable, A/B-testable and configurable.",
		pipeline: [
			{ label: "Query", description: "The user asks a question." },
			{
				label: "Query enhancement",
				description: "Rewriting, HyDE, multi-query — strategy depends on the preset (BALANCED, PRECISION, RECALL, SPEED).",
			},
			{ label: "Retrieval", description: "Hybrid vector + BM25, configurable top-K, adjustable score threshold." },
			{ label: "Reranking", description: "Dedicated reranker, scores and citations returned to the client." },
		],

		comparisonTitle: "Why not another setup?",
		comparisons: [
			{
				against: "vs a classic chatbot",
				quote:
					"A classic chatbot follows pre-defined scripts or answers from memory without sources. IgnitionRAG searches your documents in real time to answer with precise, sourced information.",
			},
			{
				against: "vs a custom ESN engagement",
				quote:
					"ESNs sell a custom build at €50,000 – €200,000, delivered over months. IgnitionRAG delivers the same outcome self-serve from €99/month, because the platform automates 90% of the work: ingestion, RAG pipeline, deployment, observability. You keep your data, your keys, and you can leave whenever.",
			},
		],

		byokTitle: "Native BYOK — your keys, not our markup",
		byokIntro:
			"Compatible with your LLM provider, zero commission. You pay the providers directly.",
		byokProviders: [
			"OpenAI",
			"Anthropic",
			"Google Gemini",
			"Azure OpenAI",
			"Mistral",
			"Meta (Llama)",
			"Hugging Face",
			"Ollama",
		],
		byokQuote:
			"Your requests never go through our accounts. We never sit between you and the model.",

		decisionTitle: "For decision makers — ROI, cost, audit",
		decisionIntro:
			"ROI dashboards, GDPR audit logs, RBAC governance, full traceability. Production metrics, not promises.",
		decisionFeatures: [
			"Hybrid retrieval: vector + BM25 + reranking",
			"Native multimodal: cross-search text ↔ images",
			"Post-ingestion LLM enrichment (summaries, entities, tags)",
			"Native MCP — your agents can invoke custom tools",
			"Self-hostable infra (Docker Compose, VPS or on-prem)",
			"GDPR-compliant, data in France, mandatory BYOK",
		],
		decisionMetrics: [
			{ value: "12,487", label: "Requests / 30d (sample Pro account)" },
			{ value: "€84", label: "LLM cost billed via BYOK" },
			{ value: "94%", label: "Measured satisfaction" },
		],

		stepsTitle: "Get started in 6 steps",
		stepsIntro: "Follow these 6 steps and you'll be live in minutes.",
		steps: [
			{ number: 1, title: "Connect your AI", description: "Configure your LLM key (BYOK)." },
			{ number: 2, title: "Import your data", description: "Documents, web pages, datasets — 3 import modes." },
			{ number: 3, title: "Quick chat", description: "Ask your first question, get a sourced answer." },
			{ number: 4, title: "Create an agent", description: "A custom AI assistant that knows your documents." },
			{ number: 5, title: "Agent + MCP chat", description: "Connected tools via MCP — the agent acts, not just answers." },
			{ number: 6, title: "Conversation tracking", description: "Analytics, history, execution traces." },
		],

		plansTitle: "Simple pricing, BYOK everywhere",
		plansIntro:
			"You pay for the platform, you pay LLMs directly to providers. No hidden commission, leave whenever.",
		plans: [
			{
				name: "Free",
				price: "€0/month",
				tagline: "For testing",
				bullets: ["1 collection", "50 documents", "1 workflow", "100 runs/month"],
				cta: { label: "Get started", href: SIGNUP_URL_EN, external: true },
			},
			{
				name: "Pro",
				price: "€99/month",
				tagline: "Most popular",
				bullets: [
					"15 collections",
					"2,000 documents",
					"20 workflows",
					"5,000 runs/month",
					"5 MCP servers",
					"All triggers",
					"API + SDK access",
					"1 user (solo)",
				],
				highlight: true,
				cta: { label: "Choose Pro", href: `${SIGNUP_URL_EN}?plan=pro`, external: true },
			},
			{
				name: "Scale",
				price: "€399/month",
				tagline: "For teams",
				bullets: [
					"50 collections",
					"10,000 documents",
					"100 workflows",
					"50,000 runs/month",
					"50 MCP servers",
					"All triggers",
					"API + SDK access",
					"15 members",
					"Priority support",
				],
				cta: { label: "Choose Scale", href: `${SIGNUP_URL_EN}?plan=scale`, external: true },
			},
			{
				name: "Enterprise",
				price: "Custom",
				tagline: "On-prem, SSO, SLA",
				bullets: [
					"Unlimited collections",
					"Dedicated deployment",
					"Contractual SLA",
					"SAML SSO",
					"Advanced audit logs",
				],
				cta: { label: "Contact the team", href: "mailto:sa.laimeche@ignitionai.fr" },
			},
		],
		plansFootnote:
			"Monthly subscriptions, EUR ex-VAT, billed by Stripe. Prices may change with 30 days' notice.",

		codeTitle: "TypeScript SDK — 5 lines to start",
		codeIntro:
			"The official `@ignitionai/sdk` ships 4 usage modes. Here is the RAG Chat mode — the fastest to integrate.",
		codeSnippet: `import { IgnitionAI } from '@ignitionai/sdk';

const client = new IgnitionAI({
  apiKey: 'ign_your_api_key',
});

const response = await client.chat.send({
  collectionId: 'your-collection-id',
  query: 'What is RAG?',
});

console.log(response.answer);
console.log(\`Sources: \${response.sources.length}\`);`,

		securityTitle: "Security, GDPR, sovereignty",
		securityBullets: [
			"Your documents and their vectors live in a dedicated collection — never mixed with other tenants.",
			"No model trained on your data.",
			"LLMs called via your BYOK keys — your requests don't go through our accounts.",
			"Hosted in France, GDPR-compliant.",
			"On-premise option for enterprise.",
		],

		finalCtaTitle: "Ready to plug in your first collection?",
		finalCtaSubtitle:
			"The free plan is enough to test on 50 documents. No credit card required to start.",
		finalCtas: {
			primary: { label: "Start for free", href: SIGNUP_URL_EN, external: true },
			secondary: { label: "Read the docs", href: DOCS_URL_EN, external: true },
		},
		support: "Got a question? Email support@ignitionrag.com.",
	},
};
