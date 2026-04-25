/**
 * YouTube channel — IgnitionAI / @salim4n product page content.
 *
 * Sources:
 *   - https://www.youtube.com/@salim4n (consent EU blocks direct scrape)
 *   - https://www.salimlaimeche.com/en (creator profile)
 *   - Cross-referenced with the IgnitionRAG Docs collection on the cadence
 *     line: "Hands-on tutorials on RAG, agents, LLM fine-tuning. New
 *     episode every other week."
 *
 * Voice: agency FR-first. Sentence case, build-in-public credo.
 *
 * Accent rationale: YouTube brand red (`red-500` / `red-600` in Tailwind).
 * Distinct from ignite-blue (RAG), indigo (Framework), amber (GenAI Labs).
 */

type Cta = { label: string; href: string; external?: boolean };

type Topic = { name: string; tagline: string; description: string };
type Feature = { title: string; description: string };

export type YoutubeChannelContent = {
	eyebrow: string;
	title: string;
	tagline: string;
	subtitle: string;
	heroCtas: { primary: Cta; secondary: Cta };
	founderQuote: string;

	whyTitle: string;
	whyIntro: string;
	whyBullets: string[];

	topicsTitle: string;
	topicsIntro: string;
	topics: Topic[];

	formatTitle: string;
	formatFeatures: Feature[];

	companionTitle: string;
	companionIntro: string;
	companionLinks: Array<{ name: string; href: string; description: string }>;

	finalCtaTitle: string;
	finalCtaSubtitle: string;
	finalCtas: { primary: Cta; secondary: Cta };
};

const CHANNEL_URL = "https://www.youtube.com/@salim4n";
const SUBSCRIBE_URL = "https://www.youtube.com/@salim4n?sub_confirmation=1";

export const youtubeChannelContent: {
	fr: YoutubeChannelContent;
	en: YoutubeChannelContent;
} = {
	fr: {
		eyebrow: "Chaîne IgnitionAI · @salim4n",
		title: "Chaîne YouTube",
		tagline: "Build-in-public AI engineering, en TypeScript",
		subtitle:
			"Tutoriels hands-on sur RAG, LangChain, LangGraph, agents conversationnels et reinforcement learning. Du code qui tourne, des démos sourcées, pas de slides marketing.",
		heroCtas: {
			primary: { label: "S'abonner", href: SUBSCRIBE_URL, external: true },
			secondary: { label: "Voir la chaîne", href: CHANNEL_URL, external: true },
		},
		founderQuote:
			"Je publie ce que je galère à faire en vrai, dans un projet qui paie un client. Si ça marche pour moi, je raconte comment. Si ça casse, je raconte pourquoi.",

		whyTitle: "Pourquoi cette chaîne existe",
		whyIntro:
			"Le contenu IA en français est dominé par deux extrêmes : les démos « ChatGPT m'a répondu, voilà » et les papers académiques. Entre les deux, il manque l'épaisseur — la livraison réelle en production, en TypeScript, avec des contraintes RGPD.",
		whyBullets: [
			"100 % en français pour les devs francophones qui en ont marre de traduire dans leur tête.",
			"Stack JS/TS — pas de Python tutorials qui ne servent à rien quand vous shippez du Next.js.",
			"Du code public, branché sur des projets clients réels (anonymisés quand il faut).",
			"Pas de sponsoring caché : je parle de mes propres produits quand c'est pertinent, et je le dis.",
		],

		topicsTitle: "Ce que vous y trouverez",
		topicsIntro:
			"Six grands thèmes reviennent — chacun directement utilisable la semaine d'après en mission ou en side-project.",
		topics: [
			{
				name: "RAG en TypeScript",
				tagline: "Pas du Python tradé en JS",
				description:
					"Embeddings, vector DB, hybrid search, reranking. De la première requête au pipeline qui tient en prod sous 100 ms.",
			},
			{
				name: "LangChain & LangGraph",
				tagline: "States, tools, routing",
				description:
					"Construction d'agents avec graphes d'états, outils sûrs, supervision et garde-fous. Patterns réutilisables.",
			},
			{
				name: "Agents conversationnels",
				tagline: "Sophie, ChefBot, et compagnie",
				description:
					"Welcome flow, suggestions de queries, transferts humain, intégration MCP. Les détails qui font la différence.",
			},
			{
				name: "TensorFlow & RL",
				tagline: "DQN, PPO, dans le navigateur",
				description:
					"Démos en direct avec le framework IgnitionAI : CartPole, GridWorld, drone navigation. ONNX export inclus.",
			},
			{
				name: "Production & RGPD",
				tagline: "Du POC au système qu'on signe",
				description:
					"BYOK, audit logs, monitoring, déploiement on-prem ou Vercel. Ce qu'on oublie systématiquement dans les tutoriels.",
			},
			{
				name: "Build-in-public",
				tagline: "Le projet du moment, en direct",
				description:
					"Quand je construis un produit (IgnitionRAG, formation, agents), je filme le côté code-en-train-de-casser.",
			},
		],

		formatTitle: "À quoi vous attendre",
		formatFeatures: [
			{
				title: "Quand",
				description: "Pas de calendrier. Je filme quand un projet ou une mission produit quelque chose qui vaut le coup d'être expliqué.",
			},
			{
				title: "Tonalité",
				description: "Build-in-public, hands-on. Plus de \"voici comment je viens de me faire avoir\" que de tutoriel léché.",
			},
			{
				title: "Langue",
				description: "Français principal, jargon technique en anglais (LLM, RAG, agent, tool — on garde les vrais termes).",
			},
			{
				title: "Côté code",
				description: "Quand le projet est public, le repo est linké en description. Quand il ne l'est pas, j'extrais le snippet utile.",
			},
		],

		companionTitle: "Comment ça s'articule avec le reste",
		companionIntro:
			"La chaîne est gratuite et le restera. C'est l'avant-goût et le complément des produits IgnitionAI.",
		companionLinks: [
			{
				name: "GenAI Labs (formation)",
				href: "https://www.genailabs.dev/",
				description: "La version structurée et accompagnée des sujets que je couvre en vidéo.",
			},
			{
				name: "IgnitionRAG (plateforme)",
				href: "https://ignitionrag.com/",
				description: "Le RAG production-grade que je dogfoode en démo.",
			},
			{
				name: "IgnitionAI Framework (open source)",
				href: "https://ignitionai.dev/",
				description: "Le framework RL TypeScript dont je montre les démos en live.",
			},
		],

		finalCtaTitle: "Abonnez-vous, vous saurez quand ça tombe",
		finalCtaSubtitle:
			"Pas de calendrier, pas de promesse de volume — juste du build-in-public quand un sujet sort et mérite d'être filmé. Si vous shippez de l'IA en TypeScript, abonnez-vous, ça vous évitera de manquer l'épisode utile.",
		finalCtas: {
			primary: { label: "S'abonner sur YouTube", href: SUBSCRIBE_URL, external: true },
			secondary: { label: "Parcourir la chaîne", href: CHANNEL_URL, external: true },
		},
	},

	en: {
		eyebrow: "IgnitionAI channel · @salim4n",
		title: "YouTube channel",
		tagline: "Build-in-public AI engineering, in TypeScript",
		subtitle:
			"Hands-on tutorials on RAG, LangChain, LangGraph, conversational agents and reinforcement learning. Working code, sourced demos, no marketing slides.",
		heroCtas: {
			primary: { label: "Subscribe", href: SUBSCRIBE_URL, external: true },
			secondary: { label: "Visit the channel", href: CHANNEL_URL, external: true },
		},
		founderQuote:
			"I publish what I'm actually fighting with on a paying client project. If it works, I show how. If it breaks, I show why.",

		whyTitle: "Why this channel exists",
		whyIntro:
			"AI content in French is dominated by two extremes: demo-tier \"ChatGPT replied something, see\" and academic papers. Between them, there's a gap — actual production delivery, in TypeScript, under GDPR constraints.",
		whyBullets: [
			"French-speaking — for developers tired of translating tutorials in their head.",
			"JS/TS stack — no Python tutorials that don't help when you ship Next.js.",
			"Public code, wired into real client projects (anonymised when needed).",
			"No hidden sponsorship: I talk about my own products when relevant, and I say so.",
		],

		topicsTitle: "What you'll find",
		topicsIntro:
			"Six recurring themes — each directly usable the week after on a real engagement or a side project.",
		topics: [
			{
				name: "RAG in TypeScript",
				tagline: "Not Python repackaged",
				description:
					"Embeddings, vector DB, hybrid search, reranking. From first query to a pipeline that holds prod under 100 ms.",
			},
			{
				name: "LangChain & LangGraph",
				tagline: "States, tools, routing",
				description:
					"Building agents with state graphs, safe tools, supervision and guardrails. Reusable patterns.",
			},
			{
				name: "Conversational agents",
				tagline: "Sophie, ChefBot, and friends",
				description:
					"Welcome flows, query suggestions, human handoff, MCP integration. The details that make a difference.",
			},
			{
				name: "TensorFlow & RL",
				tagline: "DQN, PPO, in the browser",
				description:
					"Live demos with the IgnitionAI framework: CartPole, GridWorld, drone navigation. ONNX export included.",
			},
			{
				name: "Production & GDPR",
				tagline: "From POC to a system you can sign for",
				description:
					"BYOK, audit logs, monitoring, on-prem or Vercel deployment. What tutorials systematically forget.",
			},
			{
				name: "Build-in-public",
				tagline: "The current project, live",
				description:
					"When I build a product (IgnitionRAG, training, agents), I film the code-actually-breaking side.",
			},
		],

		formatTitle: "What to expect",
		formatFeatures: [
			{
				title: "When",
				description: "No schedule. I film when a project or engagement produces something worth explaining.",
			},
			{
				title: "Tone",
				description: "Build-in-public, hands-on. More \"here's how I just got bitten\" than polished tutorial.",
			},
			{
				title: "Language",
				description: "French primary, technical jargon in English (LLM, RAG, agent, tool — we keep the real terms).",
			},
			{
				title: "About the code",
				description: "When the project is public, the repo is linked in the description. When it isn't, I extract the useful snippet.",
			},
		],

		companionTitle: "How it fits with the rest",
		companionIntro:
			"The channel is free and will stay free. It's the preview and companion of the IgnitionAI products.",
		companionLinks: [
			{
				name: "GenAI Labs (training)",
				href: "https://www.genailabs.dev/",
				description: "The structured, supported version of what I cover on video.",
			},
			{
				name: "IgnitionRAG (platform)",
				href: "https://ignitionrag.com/",
				description: "The production-grade RAG I dogfood in demos.",
			},
			{
				name: "IgnitionAI Framework (open source)",
				href: "https://ignitionai.dev/",
				description: "The TypeScript RL framework whose demos I run live.",
			},
		],

		finalCtaTitle: "Subscribe — you'll know when it drops",
		finalCtaSubtitle:
			"No schedule, no volume promise — just build-in-public episodes when a topic shows up and deserves filming. If you ship AI in TypeScript, subscribing means you won't miss the useful one.",
		finalCtas: {
			primary: { label: "Subscribe on YouTube", href: SUBSCRIBE_URL, external: true },
			secondary: { label: "Browse the channel", href: CHANNEL_URL, external: true },
		},
	},
};

export const YOUTUBE_CHANNEL_LINKS = {
	channel: CHANNEL_URL,
	subscribe: SUBSCRIBE_URL,
};
