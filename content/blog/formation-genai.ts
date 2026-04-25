/**
 * GenAI Labs — Formation Agentic AI product page content.
 *
 * Sources:
 *   - Landing : https://www.genailabs.dev/
 *   - Demo (free taster) : https://github.com/salim4n/langgraph-lab
 * Pulled 2026-04-25.
 *
 * Voice: agency FR-first. Sentence case, specific numbers, named trust
 * signals (Sanofi, BPCE, BPIfrance) front-loaded.
 */

type Cta = { label: string; href: string; external?: boolean };

type Pillar = { name: string; tagline: string; description: string };
type Outcome = { area: string; bullets: string[] };
type Testimonial = { quote: string; author: string; role: string; company: string };
type Plan = {
	name: string;
	price: string;
	billing: string;
	bullets: string[];
	cta: Cta;
};

export type FormationGenaiContent = {
	eyebrow: string;
	title: string;
	tagline: string;
	subtitle: string;
	heroCtas: { primary: Cta; secondary: Cta };
	founderQuote: string;

	trustTitle: string;
	trustLogos: string[]; // company names referenced as trust badges

	programmeTitle: string;
	programmeIntro: string;
	pillars: Pillar[];

	outcomesTitle: string;
	outcomesIntro: string;
	outcomes: Outcome[];

	stackTitle: string;
	stackIntro: string;
	stack: string[];

	audienceTitle: string;
	audienceBullets: string[];

	formatTitle: string;
	formatBullets: string[];

	testimonialsTitle: string;
	testimonialsIntro: string;
	testimonials: Testimonial[];

	pricingTitle: string;
	pricingIntro: string;
	plan: Plan;
	guarantee: string;

	taster: {
		title: string;
		description: string;
		cta: Cta;
	};

	finalCtaTitle: string;
	finalCtaSubtitle: string;
	finalCtas: { primary: Cta; secondary: Cta };
};

const STRIPE_URL = "https://buy.stripe.com/bJe8wO0L8gii0w7cwvds401";
const LANDING_URL = "https://www.genailabs.dev/";
const TASTER_REPO = "https://github.com/salim4n/langgraph-lab";

export const formationGenaiContent: {
	fr: FormationGenaiContent;
	en: FormationGenaiContent;
} = {
	fr: {
		eyebrow: "Formation IgnitionAI · GenAI Labs",
		title: "GenAI Labs",
		tagline: "Formation Agentic AI pour développeurs Node.js, React et Next.js",
		subtitle:
			"Apprenez LangChain, LangGraph, agents, outils, évaluation, observabilité et UI générative. 100 % pratique, pensé pour livrer en production. 750 € une fois, accès à vie.",
		heroCtas: {
			primary: { label: "Rejoindre maintenant", href: STRIPE_URL, external: true },
			secondary: { label: "Voir le programme complet", href: LANDING_URL, external: true },
		},
		founderQuote:
			"De l'appel LLM aux états, outils, routage, mémoire et récupération de contexte. Patterns éprouvés et bonnes pratiques — pas du wrapping ChatGPT.",

		trustTitle: "Des ingénieurs qui m'ont fait confiance",
		trustLogos: ["Sanofi", "BPCE", "BPIfrance", "Wonderlive", "Spidr", "DataManufactura"],

		programmeTitle: "Architecture agentique, de A à Z",
		programmeIntro:
			"Un parcours intensif et pratique pour construire, évaluer et déployer des agents avec LangGraph. Six piliers, pensés pour les développeurs JavaScript.",
		pillars: [
			{
				name: "Agent reasoning",
				tagline: "ReAct, ToolUse, supervision",
				description:
					"Routage et supervision pour des trajectoires fiables. L'agent décide, vous gardez le contrôle.",
			},
			{
				name: "RAG & mémoire",
				tagline: "Indexation, retrieval, hygiène",
				description:
					"Mémoire structurée à long terme, récupération de contexte propre, plus de hallucinations sourcées par accident.",
			},
			{
				name: "Évaluation",
				tagline: "Golden sets et benchmarks",
				description:
					"Tests qualitatifs et quantitatifs, métriques de tolérance, boucles d'amélioration. Pas de prod sans evals.",
			},
			{
				name: "Observabilité",
				tagline: "Tracing, logs, debugging",
				description:
					"Instrumentez chaque run. Voyez ce que fait l'agent, à quelle étape, avec quel coût.",
			},
			{
				name: "Multi-agents",
				tagline: "Orchestration et coordination",
				description:
					"Rôles spécialisés, supervisor pattern, swarms. Quand un agent ne suffit pas, vous savez en monter trois.",
			},
			{
				name: "UI générative",
				tagline: "Streaming, confirmations, retours",
				description:
					"Interfaces réactives, ergonomie de boucles humain-IA, retours utilisateur guidés. Le front compte autant que l'agent.",
			},
		],

		outcomesTitle: "Ce que vous saurez faire à la fin",
		outcomesIntro:
			"À l'issue de la formation, vous saurez concevoir, évaluer et déployer des agents robustes, prêts pour la production.",
		outcomes: [
			{
				area: "LangGraph & agents",
				bullets: [
					"Concevoir des graphes d'états avec transitions, contrôleurs et gestion d'erreurs",
					"Construire des outils sûrs, planifier la sélection et router par intention",
					"Implémenter mémoire long terme, RAG et hygiène de contexte",
				],
			},
			{
				area: "Écosystème & ops",
				bullets: [
					"Tester vos agents avec golden sets, métriques et tolérances",
					"Tracer logs, métriques et inspection des runs en production",
					"Intégrer OpenAI, Anthropic, Vercel AI SDK, vector DB et APIs",
				],
			},
			{
				area: "Production & sécurité",
				bullets: [
					"Garde-fous prompts, filtres, timeouts et sandboxing",
					"Déployer serveurs, queues, workers, jobs et monitoring",
					"UX & UI générative : streaming, confirmations, retours guidés",
				],
			},
		],

		stackTitle: "La stack que vous maîtriserez",
		stackIntro:
			"Pas de toolset secret. Les briques les plus solides du marché agentique JS, assemblées dans le bon ordre.",
		stack: [
			"LangChain",
			"LangGraph",
			"OpenAI",
			"Anthropic",
			"Vercel AI SDK",
			"Bases vectorielles",
			"React",
			"Next.js",
			"Node.js",
		],

		audienceTitle: "C'est pour vous si…",
		audienceBullets: [
			"Vous êtes développeur Node.js, React ou Next.js et vous voulez livrer du GenAI sérieux.",
			"Vous avez wrappé l'API OpenAI, ça marche, mais vous savez que ce n'est pas une archi.",
			"Votre boîte vous demande des « agents » et vous voulez comprendre vraiment ce qu'on vous demande.",
			"Vous voulez sortir de la prison du prompt engineering et entrer dans l'ingénierie agentique.",
		],

		formatTitle: "Format : self-paced, mais pas seul",
		formatBullets: [
			"Apprenez à votre rythme — vidéos + exercices pratiques + CLI interactif.",
			"Conférences live hebdomadaires pour les questions et démos avancées.",
			"Discord privé : entraide entre pairs, retours de code, accès à l'instructeur.",
			"Accès à vie : revoyez les modules, suivez les mises à jour quand l'écosystème bouge.",
		],

		testimonialsTitle: "Ils ont travaillé avec l'instructeur",
		testimonialsIntro:
			"Salim Laimeche, certifié TensorFlow et fondateur d'IgnitionAI. Voici ce que disent les ingénieurs et leads qu'il a accompagnés.",
		testimonials: [
			{
				quote:
					"Salim a réalisé un audit de notre solution GenAI. Il nous a conseillés sur la façon d'améliorer la qualité de la solution.",
				author: "Trevor Pinkney",
				role: "Lead Software Engineer",
				company: "Sanofi Digital Accelerator",
			},
			{
				quote:
					"Salim s'est positionné très tôt sur TensorFlow et l'entraînement de modèles open-source.",
				author: "Luc Ebert",
				role: "Gen AI Expert",
				company: "BPCE",
			},
			{
				quote:
					"Il peut transformer des concepts IA complexes en solutions concrètes qui fonctionnent vraiment.",
				author: "Mohamed Alani",
				role: "ML Engineer",
				company: "BPIfrance",
			},
			{
				quote:
					"Que ce soit ses compétences de développement ou ses compétences IA, il a été une vraie valeur ajoutée.",
				author: "Geoffrey Detrousselle",
				role: "CEO",
				company: "Spidr",
			},
		],

		pricingTitle: "Un seul tarif, transparent",
		pricingIntro:
			"Pas de palier, pas d'upsell. Un paiement, l'accès complet, à vie.",
		plan: {
			name: "GenAI Labs — accès complet",
			price: "750 €",
			billing: "Paiement unique · accès à vie",
			bullets: [
				"Programme vidéo complet (6 piliers)",
				"Exercices pratiques + CLI interactif",
				"Conférences live hebdomadaires",
				"Discord privé d'entraide",
				"Accès aux mises à jour à vie",
				"Workshops et démos avancées",
			],
			cta: { label: "Rejoindre maintenant", href: STRIPE_URL, external: true },
		},
		guarantee: "Garantie satisfait ou remboursé sous 14 jours.",

		taster: {
			title: "Goûter avant de payer ?",
			description:
				"`langgraph-lab` est un mini swarm ChefBot open-source du même instructeur — un avant-goût concret de l'orchestration multi-agents avec LangGraph.",
			cta: { label: "Voir le repo public", href: TASTER_REPO, external: true },
		},

		finalCtaTitle: "Sortez de la prison du prompt engineering",
		finalCtaSubtitle:
			"Apprenez l'ingénierie agentique avec quelqu'un qui livre des agents en production, pas des démos.",
		finalCtas: {
			primary: { label: "Rejoindre maintenant", href: STRIPE_URL, external: true },
			secondary: { label: "Voir le programme", href: LANDING_URL, external: true },
		},
	},

	en: {
		eyebrow: "IgnitionAI training · GenAI Labs",
		title: "GenAI Labs",
		tagline: "Agentic AI training for Node.js, React and Next.js developers",
		subtitle:
			"Learn LangChain, LangGraph, agents, tools, evaluation, observability and generative UI. 100% practical, built to ship to production. €750 one-time, lifetime access.",
		heroCtas: {
			primary: { label: "Enrol now", href: STRIPE_URL, external: true },
			secondary: { label: "See the full programme", href: LANDING_URL, external: true },
		},
		founderQuote:
			"From LLM calls to state, tools, routing, memory and context retrieval. Battle-tested patterns — not ChatGPT wrapping.",

		trustTitle: "Engineers who trusted me",
		trustLogos: ["Sanofi", "BPCE", "BPIfrance", "Wonderlive", "Spidr", "DataManufactura"],

		programmeTitle: "Agentic architecture, end to end",
		programmeIntro:
			"An intensive, hands-on track to build, evaluate and deploy agents with LangGraph. Six pillars, designed for JavaScript developers.",
		pillars: [
			{
				name: "Agent reasoning",
				tagline: "ReAct, ToolUse, supervision",
				description:
					"Routing and supervision for reliable trajectories. The agent decides, you stay in control.",
			},
			{
				name: "RAG & memory",
				tagline: "Indexing, retrieval, hygiene",
				description:
					"Long-term structured memory, clean context retrieval, no more accidental sourced hallucinations.",
			},
			{
				name: "Evaluation",
				tagline: "Golden sets and benchmarks",
				description:
					"Qualitative and quantitative tests, tolerance metrics, improvement loops. No prod without evals.",
			},
			{
				name: "Observability",
				tagline: "Tracing, logs, debugging",
				description:
					"Instrument every run. See what the agent does, at which step, with what cost.",
			},
			{
				name: "Multi-agents",
				tagline: "Orchestration and coordination",
				description:
					"Specialised roles, supervisor pattern, swarms. When one agent isn't enough, you can stand up three.",
			},
			{
				name: "Generative UI",
				tagline: "Streaming, confirmations, feedback",
				description:
					"Reactive interfaces, human-in-the-loop ergonomics, guided user feedback. The front matters as much as the agent.",
			},
		],

		outcomesTitle: "What you'll be able to do by the end",
		outcomesIntro:
			"By the end of the training, you'll be able to design, evaluate and deploy robust agents, ready for production.",
		outcomes: [
			{
				area: "LangGraph & agents",
				bullets: [
					"Design state graphs with transitions, controllers and error handling",
					"Build safe tools, plan selection and route by intent",
					"Implement long-term memory, RAG and context hygiene",
				],
			},
			{
				area: "Ecosystem & ops",
				bullets: [
					"Test your agents with golden sets, metrics and tolerances",
					"Trace logs, metrics and run inspection in production",
					"Integrate OpenAI, Anthropic, Vercel AI SDK, vector DBs and APIs",
				],
			},
			{
				area: "Production & security",
				bullets: [
					"Prompt guardrails, filters, timeouts and sandboxing",
					"Deploy servers, queues, workers, jobs and monitoring",
					"UX & generative UI: streaming, confirmations, guided feedback",
				],
			},
		],

		stackTitle: "The stack you'll master",
		stackIntro:
			"No secret toolset. The most solid bricks of the JS agentic market, assembled in the right order.",
		stack: [
			"LangChain",
			"LangGraph",
			"OpenAI",
			"Anthropic",
			"Vercel AI SDK",
			"Vector DBs",
			"React",
			"Next.js",
			"Node.js",
		],

		audienceTitle: "It's for you if…",
		audienceBullets: [
			"You are a Node.js, React or Next.js developer and you want to ship serious GenAI.",
			"You wrapped the OpenAI API, it works, but you know it's not an architecture.",
			"Your company keeps asking for \"agents\" and you want to actually understand what's being asked.",
			"You want to break out of prompt-engineering jail and enter agentic engineering.",
		],

		formatTitle: "Format: self-paced, but not solo",
		formatBullets: [
			"Learn at your pace — videos + practical exercises + interactive CLI.",
			"Weekly live conferences for questions and advanced demos.",
			"Private Discord: peer help, code reviews, instructor access.",
			"Lifetime access: revisit modules, follow updates as the ecosystem moves.",
		],

		testimonialsTitle: "They worked with the instructor",
		testimonialsIntro:
			"Salim Laimeche, TensorFlow-certified and founder of IgnitionAI. Here's what the engineers and leads he supported say.",
		testimonials: [
			{
				quote:
					"Salim ran a GenAI audit on our solution. He advised us on how to improve quality.",
				author: "Trevor Pinkney",
				role: "Lead Software Engineer",
				company: "Sanofi Digital Accelerator",
			},
			{
				quote:
					"Salim positioned himself very early on TensorFlow and open-source model training.",
				author: "Luc Ebert",
				role: "Gen AI Expert",
				company: "BPCE",
			},
			{
				quote:
					"He turns complex AI concepts into concrete solutions that actually work.",
				author: "Mohamed Alani",
				role: "ML Engineer",
				company: "BPIfrance",
			},
			{
				quote:
					"Whether dev or AI skills, he's been a real added value to the team.",
				author: "Geoffrey Detrousselle",
				role: "CEO",
				company: "Spidr",
			},
		],

		pricingTitle: "One transparent price",
		pricingIntro:
			"No tiers, no upsell. One payment, full access, for life.",
		plan: {
			name: "GenAI Labs — full access",
			price: "€750",
			billing: "One-time payment · lifetime access",
			bullets: [
				"Full video programme (6 pillars)",
				"Practical exercises + interactive CLI",
				"Weekly live conferences",
				"Private peer-help Discord",
				"Lifetime access to updates",
				"Workshops and advanced demos",
			],
			cta: { label: "Enrol now", href: STRIPE_URL, external: true },
		},
		guarantee: "14-day money-back guarantee.",

		taster: {
			title: "Want a taste before paying?",
			description:
				"`langgraph-lab` is an open-source mini ChefBot swarm by the same instructor — a concrete preview of multi-agent orchestration with LangGraph.",
			cta: { label: "See the public repo", href: TASTER_REPO, external: true },
		},

		finalCtaTitle: "Break out of prompt-engineering jail",
		finalCtaSubtitle:
			"Learn agentic engineering from someone who ships production agents, not demos.",
		finalCtas: {
			primary: { label: "Enrol now", href: STRIPE_URL, external: true },
			secondary: { label: "See the programme", href: LANDING_URL, external: true },
		},
	},
};

export const FORMATION_GENAI_LINKS = {
	stripe: STRIPE_URL,
	landing: LANDING_URL,
	taster: TASTER_REPO,
};
