/**
 * i18n source of truth — FR canonical, EN mirror.
 * Voice rules (cf. RESTRUCTURE-PLAN.md §9):
 *   - Sentence case everywhere in FR (no Title Case).
 *   - "IgnitionAI" is one word.
 *   - Prefer specific numbers over vague adjectives ("85%+ précision" over "haute précision").
 *   - Emojis = rhythm markers, not decoration (max 2-3 per block).
 */

/**
 * Single source of truth for the support inbox.
 * Anything that builds a `mailto:` link should import this constant
 * rather than hard-coding the address.
 */
export const SUPPORT_EMAIL = "sa.laimeche@ignitionai.fr";

/**
 * Public Calendly link used by every "Réserver un appel" CTA.
 * TODO: replace with the real Calendly URL when the booking page is live.
 */
export const CALENDLY_URL = "https://calendly.com/ignitionai/30min";

export const messages = {
	en: {
		nav: {
			services: "Services",
			contact: "Contact",
			about: "About",
			caseStudies: "Case studies",
			blog: "Blog",
			products: "Products",
			getStarted: "Book a call",
			openMenu: "Open menu",
			switchToOther: "Switch to French",
			toggleLabel: "FR",
		},
		footer: {
			tagline:
				"French AI agency specialized in enterprise RAG, LLM agents and custom solutions.",
			copyright: "All rights reserved",
			titles: {
				services: "Services",
				company: "Company",
				products: "Products",
			},
		},
		breadcrumb: {
			home: "Home",
		},
		actions: {
			backToBlog: "Back to blog",
			discussTopic: "Discuss the topic",
			seeService: "See the service",
		},
		blogArticle: {
			beingWritten: "Article being written",
			comingSoon:
				"Full MDX content publishing soon. In the meantime, let's talk directly.",
		},
		contactChat: {
			welcome:
				"👋 Hello! I'm **Sophie**, AI consultant at IgnitionAI.\n\nI'm here to discuss your artificial intelligence projects and help you find the best solutions for your business.\n\n💡 **I can advise you on**:\n- 🔮 **Enterprise RAG Systems**: Leverage your proprietary data\n- 💬 **Conversational Agents**: Automate customer support\n- 🧠 **LLM Solutions**: Custom GPT-4, Claude, LLaMA\n- 🤖 **Multi-Agent Systems**: Intelligent automation\n\nHow can I help you today? 😊",
			error:
				"Sorry, an error occurred. Please try again or use the contact link below.",
			placeholder: "Ask about our AI services...",
			suggestedQuestions: "Suggested questions:",
			online: "Online now",
			poweredBy: "Powered by GPT-4 • Instant responses",
			agentLabel: "AI Agent",
			suggestedList: [
				"What are your AI services?",
				"How to automate customer support?",
				"What's the cost of a RAG system?",
				"How to integrate a chatbot on my website?",
			],
		},
		hero: {
			eyebrow: "French AI agency · Paris & remote",
			chip: "Custom AI solutions",
			title: "Custom AI for enterprise teams",
			subtitle:
				"Specialized in enterprise RAG and LLM agents. 85%+ measured accuracy, 99.9% SLA, 4–8 week delivery. Trusted by BNP, Sanofi, Deloitte and Brevo.",
			ctaPrimary: "Book a 30-min call",
			ctaSecondary: "See case studies",
		},
		clients: {
			eyebrow: "Trusted by",
			title: "Teams that ship with us",
		},
		services: {
			eyebrow: "Our services",
			title: "Four AI levers for your business",
			learnMoreCta: "Learn more",
			labels: {
				measuredBenefits: "Measured benefits",
			},
			rag: {
				title: "Enterprise RAG systems",
				shortDescription:
					"Turn your knowledge base into a competitive advantage.",
				stat: "85%+ accuracy",
				description:
					"Advanced retrieval-augmented generation that seamlessly integrates your proprietary data with state-of-the-art language models.",
				longDescription:
					"Our enterprise RAG systems combine cutting-edge retrieval with powerful LLMs to create intelligent systems that understand and leverage your proprietary data. We build custom solutions that transform your knowledge base into a competitive advantage, enabling accurate, context-aware responses that drive business value.",
				features: [
					"Custom connectors for all major data sources (SQL, NoSQL, cloud storage)",
					"Advanced semantic search with multi-vector embeddings",
					"Automated document processing with OCR and structure detection",
					"High-availability architecture with 99.9% uptime SLA",
					"Real-time indexing and incremental updates",
					"Multi-language support with cross-lingual retrieval",
				],
				useCases: [
					"Internal knowledge base Q&A for enterprise teams",
					"Customer support automation with contextual answers",
					"Legal document analysis and compliance checking",
					"Research paper discovery and summarization",
					"Product catalog search and recommendation",
				],
				technologies: ["OpenAI", "LangChain", "Pinecone", "Weaviate", "Elasticsearch", "PostgreSQL"],
				details: [
					"Custom data source connectors",
					"Semantic search optimization",
					"Automated document processing pipeline",
					"High-availability architecture",
				],
				benefits: [
					"85%+ increase in response accuracy",
					"Immediate knowledge base valorization",
					"Near-zero hallucination rate",
					"Real-time business context maintenance",
				],
			},
			chatbots: {
				title: "Conversational agents",
				shortDescription:
					"Automate tier-1 support with chatbots that actually understand.",
				stat: "-70% support costs",
				description:
					"Next-generation LLM-powered chatbots with deep contextual understanding and enterprise-grade capabilities.",
				longDescription:
					"Our conversational agents leverage the latest LLM technology to create natural, context-aware interactions that feel genuinely human. We design and deploy intelligent chatbots that understand intent, maintain conversation context, and provide accurate, helpful responses across every customer touchpoint.",
				features: [
					"Multi-channel deployment (web, mobile, Slack, Teams, WhatsApp)",
					"Advanced personality and tone customization per use case",
					"Native support for 100+ languages with cultural awareness",
					"Real-time analytics dashboard with conversation insights",
					"Seamless human handoff with context preservation",
					"Integration with CRM, ticketing, and knowledge bases",
				],
				useCases: [
					"24/7 customer support with tier-1 issue resolution",
					"Lead qualification and sales assistance",
					"Employee onboarding and IT helpdesk",
					"E-commerce product recommendations and order tracking",
					"Healthcare appointment scheduling and triage",
				],
				technologies: ["GPT-4", "Claude", "Rasa", "Dialogflow", "LangChain", "WebSocket"],
				details: [
					"Multi-channel deployment (web, mobile, API)",
					"Advanced tone and personality customization",
					"Native multilingual capabilities",
					"Real-time behavioral analytics",
				],
				benefits: [
					"70% reduction in support costs",
					"40% improvement in CSAT scores",
					"24/7 scalable customer support",
					"Automated customer insight generation",
				],
			},
			llm: {
				title: "Custom LLM solutions",
				shortDescription:
					"GPT-4, Claude and Mistral deployed under your GDPR constraints.",
				stat: "-40% ops costs",
				description:
					"Custom-built large language model implementations leveraging GPT-4, Claude, and LLaMA to solve your specific business challenges.",
				longDescription:
					"We architect and deploy enterprise-grade LLM solutions tailored to your unique requirements. From model selection and fine-tuning to production deployment and monitoring, we handle every aspect of integrating large language models into your operations while ensuring security, compliance, and cost-effectiveness.",
				features: [
					"Industry-specific model fine-tuning and domain adaptation",
					"Optimized inference with latency < 2s and cost reduction strategies",
					"Enterprise security with data encryption and access controls",
					"Continuous monitoring with performance dashboards and alerts",
					"A/B testing framework for model comparison",
					"Automated prompt engineering and optimization",
				],
				useCases: [
					"Automated report generation from structured data",
					"Contract analysis and risk assessment",
					"Code generation and technical documentation",
					"Medical record summarization and clinical decision support",
					"Financial document processing and fraud detection",
				],
				technologies: ["GPT-4", "Claude", "LLaMA", "Mistral", "Azure OpenAI", "AWS Bedrock"],
				details: [
					"Industry-specific model fine-tuning",
					"Optimized inference costs and latency",
					"Secure enterprise integration",
					"Continuous performance monitoring",
				],
				benefits: [
					"40-60% reduction in operational costs",
					"Automated complex document processing",
					"Accelerated time-to-market",
					"GDPR-compliant data handling",
				],
			},
			agents: {
				title: "Multi-step autonomous agents",
				shortDescription:
					"Orchestrate complex workflows without human intervention.",
				stat: "-80% manual tasks",
				description:
					"Self-orchestrating AI agents powered by LangChain and AutoGPT for complex business process automation.",
				longDescription:
					"Our multi-agent systems employ autonomous AI agents that collaborate to solve complex, multi-step problems. Using frameworks like LangChain and AutoGPT, we create intelligent systems that can plan, execute, and adapt workflows without human intervention, transforming how your organization operates.",
				features: [
					"LangChain and AutoGPT architecture with tool integration",
					"Self-optimizing workflows that learn from execution patterns",
					"Seamless integration with enterprise APIs and databases",
					"Real-time monitoring with execution traces and debugging",
					"Agent collaboration protocols for complex tasks",
					"Safety guardrails and human-in-the-loop controls",
				],
				useCases: [
					"Automated customer onboarding and verification workflows",
					"Intelligent data pipeline orchestration and ETL",
					"Multi-step research and competitive intelligence gathering",
					"Automated testing and QA with self-healing capabilities",
					"Supply chain optimization and inventory management",
				],
				technologies: ["LangChain", "AutoGPT", "CrewAI", "LangGraph", "ReAct", "Function Calling"],
				details: [
					"LangChain/AutoGPT architecture",
					"Self-optimizing workflows",
					"Enterprise API integration",
					"Real-time performance monitoring",
				],
				benefits: [
					"End-to-end process automation",
					"80% reduction in manual tasks",
					"Audited autonomous decision-making",
					"Unlimited operational scaling",
				],
			},
		},
		benefits: {
			eyebrow: "Why IgnitionAI",
			title: "Numbers that matter",
			items: [
				{
					stat: "85%+",
					label: "Measured RAG accuracy",
					description: "On production deployments, across industries.",
				},
				{
					stat: "99.9%",
					label: "High-availability SLA",
					description: "With incremental indexing and failover.",
				},
				{
					stat: "-40%",
					label: "LLM ops cost reduction",
					description: "Via inference optimization and model selection.",
				},
				{
					stat: "-70%",
					label: "Customer support costs",
					description: "Tier-1 resolved by conversational agents.",
				},
				{
					stat: "4–8 wk",
					label: "POC to production",
					description: "From first scoping call to deployed system.",
				},
				{
					stat: "100%",
					label: "GDPR compliant",
					description: "Data hosted in France / EU, full audit trail.",
				},
			],
		},
		testimonials: {
			eyebrow: "Clients",
			title: "What teams say",
			emptySlot: "Slot reserved for a real client quote — to collect.",
			items: [
				{
					quote:
						"IgnitionAI delivered our RAG assistant in 6 weeks. Today 45% of tier-1 tickets are resolved without a human.",
					author: "CTO",
					company: "Pharma mid-market (anonymised)",
				},
				{
					quote:
						"Fine-tuning pipeline set up end-to-end. Our document retrieval went from 47% to 89% precision.",
					author: "Head of data",
					company: "Industrial group (anonymised)",
				},
				{
					quote: "",
					author: "",
					company: "",
				},
			],
		},
		process: {
			eyebrow: "How we work",
			title: "Our 4-step process",
			steps: [
				{
					label: "Audit & scoping",
					duration: "1 week",
					description:
						"Deep-dive on your data, needs and constraints. We leave with a concrete POC plan.",
				},
				{
					label: "POC",
					duration: "2–3 weeks",
					description:
						"Working prototype on your real data. You validate accuracy and fit before going further.",
				},
				{
					label: "Production",
					duration: "2–4 weeks",
					description:
						"Secure deployment, monitoring, team training. Your system goes live.",
				},
				{
					label: "Run & optimise",
					duration: "Ongoing",
					description:
						"Iterations, fine-tuning, model upgrades. We stay engaged as your system evolves.",
				},
			],
		},
		faqs: {
			eyebrow: "FAQ",
			title: "Frequently asked questions",
			items: [
				{
					question: "How much does an AI project cost at IgnitionAI?",
					answer:
						"Projects typically range from €15k (focused POC) to €120k+ (production-grade RAG with integrations). We scope on value, not on man-days — you get a fixed price before starting.",
				},
				{
					question: "Do you work with SMBs or only enterprise?",
					answer:
						"Both. We run projects for SMBs (50–500 employees) with lean deployments and for enterprise teams at BNP, Sanofi, Deloitte. The tech stack scales, the approach stays the same.",
				},
				{
					question: "Do my data stay in Europe?",
					answer:
						"Yes. We host on EU providers (OVH, Azure EU, AWS eu-west) and can deploy in your VPC or on-prem. Full GDPR compliance, DPA signed, audit trail on every request.",
				},
				{
					question: "RAG or fine-tuning — what's the difference?",
					answer:
						"RAG retrieves your documents at query time and injects them into the LLM context — fast to deploy, always up-to-date. Fine-tuning teaches the model your domain — slower but cheaper at scale. We recommend one, the other or both based on your volume.",
				},
				{
					question: "How long from POC to production?",
					answer:
						"4 to 8 weeks on average. The POC takes 2-3 weeks, production hardening and integration 2-4 more. We've shipped in 3 weeks and we've shipped in 4 months — it depends on the depth of integration.",
				},
			],
		},
		cta: {
			title: "Ready to launch your AI project?",
			subtitle:
				"A 30-minute call to scope your need. No commitment, no sales pitch — engineering advice.",
			primary: "Book a call",
			secondary: "Contact us by email",
			chatLink: "Or chat with Sophie, our AI consultant",
		},
		realisations: {
			title: "Case studies",
			subtitle:
				"Production deployments across pharma, finance, industry and SaaS. Numbers first, marketing second.",
			intro:
				"Every project below is in production. Names are disclosed when the client has agreed, anonymised otherwise. Every metric is measured on our side and validated by the client.",
			labels: {
				anonymised: "Anonymised client",
				challenge: "Challenge",
				solution: "Solution",
				stack: "Stack",
			},
			items: [
				{
					sector: "Pharmaceutical mid-market",
					client: "anonymised",
					challenge:
						"Research teams losing hours weekly searching legacy document repositories for clinical study references.",
					solution:
						"Enterprise RAG over 12k internal documents with multi-vector embeddings and cross-lingual retrieval.",
					stack: ["OpenAI", "Weaviate", "LangChain", "Next.js"],
					metrics: [
						{ value: "62%", label: "Search time reduction" },
						{ value: "89%", label: "Retrieval precision" },
						{ value: "6 wk", label: "POC to production" },
					],
					serviceSlug: "rag",
				},
				{
					sector: "E-commerce SaaS",
					client: "Brevo",
					challenge:
						"Tier-1 customer support handling 4,000+ tickets/week, agents overwhelmed by repetitive questions.",
					solution:
						"Multi-channel conversational agent trained on existing help center + seamless handoff to humans.",
					stack: ["GPT-4", "LangChain", "Slack", "Zendesk"],
					metrics: [
						{ value: "45%", label: "Tier-1 auto-resolved" },
						{ value: "-32%", label: "Avg resolution time" },
						{ value: "CSAT +18%", label: "Customer satisfaction" },
					],
					serviceSlug: "agents-conversationnels",
				},
				{
					sector: "Industrial group",
					client: "anonymised",
					challenge:
						"Contract analysis bottleneck — legal team reviewing 200+ supplier contracts per quarter manually.",
					solution:
						"Custom LLM fine-tuned on historical contract clauses + risk classification pipeline.",
					stack: ["Claude", "AWS Bedrock", "PostgreSQL"],
					metrics: [
						{ value: "-78%", label: "Review time per contract" },
						{ value: "94%", label: "Clause classification accuracy" },
						{ value: "4 wk", label: "Fine-tuning to production" },
					],
					serviceSlug: "llm",
				},
			],
			cta: {
				title: "Your project could be next",
				description:
					"Tell us about your use case. We'll tell you in 30 minutes whether AI is the right tool and how we'd ship it.",
				button: "Book a call",
			},
		},
		blog: {
			title: "Technical blog",
			subtitle:
				"Engineering notes on RAG, LLMs and production AI. No fluff, runnable code, real numbers.",
			readMore: "Read article",
			empty:
				"Articles coming soon. The first posts cover our products and the engineering decisions behind them.",
			plannedLabel: "Planned",
			articles: [
				{
					slug: "ignitionrag",
					title: "IgnitionRAG",
					excerpt:
						"Production-grade RAG without six months of assembly. Connect your LLM key, upload your docs, ship a sourced assistant in minutes.",
					date: "Live · April 2026",
					tags: ["Product", "RAG", "BYOK"],
					planned: false,
				},
				{
					slug: "reinforcement-learning-framework",
					title: "IgnitionAI Framework",
					excerpt:
						"The ML-Agents of the JavaScript ecosystem. Train RL agents in the browser, deploy anywhere via ONNX. v0.1, MIT, 184+ tests.",
					date: "Live · v0.1",
					tags: ["Product", "RL", "Open source", "TypeScript"],
					planned: false,
				},
				{
					slug: "youtube-channel",
					title: "YouTube channel",
					excerpt:
						"Build-in-public AI engineering, in TypeScript. Occasional deep dives on RAG, LangChain, LangGraph, agents and RL — when a project produces something worth filming.",
					date: "Live · @salim4n",
					tags: ["Content", "TypeScript", "Build in public"],
					planned: false,
				},
				{
					slug: "formation-genai",
					title: "GenAI Labs",
					excerpt:
						"Agentic AI training for Node.js / React / Next.js devs. LangChain, LangGraph, RAG, evals, production. €750 one-time, lifetime access, 14-day money-back.",
					date: "Live · €750 lifetime",
					tags: ["Product", "Training", "Agentic AI"],
					planned: false,
				},
				{
					slug: "rag-entreprise-guide-complet",
					title: "Enterprise RAG: the complete guide",
					excerpt:
						"Architecture, embedding strategies, retrieval optimisation and production pitfalls. Based on 12+ shipped RAG systems.",
					date: "Planned · Q2 2026",
					tags: ["RAG", "Architecture"],
					planned: true,
				},
				{
					slug: "rgpd-llm-guide",
					title: "GDPR-compliant LLM deployment in France",
					excerpt:
						"Legal hosting, DPA templates, data flow audit and the 3 mistakes we see most often.",
					date: "Planned · Q2 2026",
					tags: ["GDPR", "LLM", "Compliance"],
					planned: true,
				},
				{
					slug: "agents-conversationnels-tier1",
					title: "Tier-1 support agents that actually work",
					excerpt:
						"How to design a chatbot that resolves 45% of tickets without hallucinating — the hard-earned playbook.",
					date: "Planned · Q3 2026",
					tags: ["Agents", "Support"],
					planned: true,
				},
			],
		},
		contactPage: {
			title: "Let's talk",
			subtitle:
				"The fastest way is to book a 30-minute call. You can also chat with Sophie, our AI consultant, or send a message via the form.",
			methods: [
				{
					label: "Book a call",
					description: "30 minutes, video, free — direct calendar.",
					cta: "Book on Calendly",
				},
				{
					label: "Email",
					description: "Best for detailed RFPs or partnership requests.",
					cta: "Open mail client",
				},
				{
					label: "Chat with Sophie",
					description: "Our AI consultant — instant answers on our services.",
					cta: "Start chat",
				},
			],
			formTitle: "Or fill out this form",
			formSubtitle: "We'll reply within one business day.",
			sophieTitle: "Or chat with Sophie",
			sophieDescription:
				"Our AI consultant answers instantly on services, timelines, pricing.",
		},
		aboutPage: {
			eyebrow: "About IgnitionAI",
		},
		serviceDetails: {
			overview: "Overview",
			features: "Key features",
			useCases: "Use cases",
			technologies: "Technologies",
			cta: {
				title: "Ready to get started?",
				description: "Let's discuss how this service can transform your business.",
				button: "Contact us",
			},
		},
		contact: {
			firstName: "First name",
			firstNamePlaceholder: "John",
			lastName: "Last name",
			lastNamePlaceholder: "Doe",
			email: "Email",
			emailPlaceholder: "john.doe@company.com",
			phone: "Phone (optional)",
			phonePlaceholder: "+1 (555) 123-4567",
			company: "Company",
			companyPlaceholder: "Your company name",
			message: "Message",
			messagePlaceholder: "Tell us about your project...",
			submit: "Send message",
			success: "Thank you! We'll get back to you soon.",
		},
		about: {
			title: "About IgnitionAI",
			subtitle: "Specialised AI consultancy focused on practical business applications.",
			description:
				"Specialised AI consultancy focused on practical business applications of language models and intelligent systems. TensorFlow-certified engineers with enterprise LLM deployment experience.",
			mission: {
				title: "Our mission",
				description:
					"Bridge the gap between cutting-edge AI and business needs through practical, production-ready solutions.",
			},
			expertise: {
				title: "Our expertise",
				items: [
					"TensorFlow-certified engineers with enterprise LLM deployment experience",
					"Deep expertise in RAG systems and vector database optimisation",
					"Production-grade multi-agent architecture implementation",
					"Fine-tuning and custom model development",
					"End-to-end AI solution architecture and deployment",
				],
			},
			approach: {
				title: "Our approach",
				description:
					"Measurable business value through carefully architected AI solutions that are secure, scalable and cost-effective.",
				items: [
					"Requirements analysis and feasibility study",
					"Proof of concept and rapid prototyping",
					"Production deployment with monitoring",
					"Continuous optimisation and support",
				],
			},
			cta: {
				title: "Ready to start your AI journey?",
				description: "Let's discuss how we can transform your business with AI.",
				button: "Get in touch",
			},
		},
	},
	fr: {
		nav: {
			services: "Services",
			contact: "Contact",
			about: "À propos",
			caseStudies: "Réalisations",
			blog: "Blog",
			products: "Produits",
			getStarted: "Réserver un appel",
			openMenu: "Ouvrir le menu",
			switchToOther: "Switch to English",
			toggleLabel: "EN",
		},
		footer: {
			tagline:
				"Agence IA française spécialisée en RAG entreprise, agents LLM et solutions sur mesure.",
			copyright: "Tous droits réservés",
			titles: {
				services: "Services",
				company: "Entreprise",
				products: "Produits",
			},
		},
		breadcrumb: {
			home: "Accueil",
		},
		actions: {
			backToBlog: "Retour au blog",
			discussTopic: "Discuter du sujet",
			seeService: "Voir le service",
		},
		blogArticle: {
			beingWritten: "Article en cours de rédaction",
			comingSoon:
				"Le contenu MDX complet sera publié prochainement. En attendant, échangeons directement.",
		},
		contactChat: {
			welcome:
				"👋 Bonjour ! Je suis **Sophie**, consultante IA chez IgnitionAI.\n\nJe suis là pour discuter de vos projets d'intelligence artificielle et vous aider à trouver les meilleures solutions pour votre entreprise.\n\n💡 **Je peux vous conseiller sur** :\n- 🔮 **Systèmes RAG Entreprise** : Valorisez vos données propriétaires\n- 💬 **Agents Conversationnels** : Automatisez votre support client\n- 🧠 **Solutions LLM** : GPT-4, Claude, LLaMA sur mesure\n- 🤖 **Systèmes Multi-Agents** : Automatisation intelligente\n\nComment puis-je vous aider aujourd'hui ? 😊",
			error:
				"Désolé, une erreur s'est produite. Réessayez, ou utilisez le lien contact ci-dessous.",
			placeholder: "Posez votre question sur nos services IA...",
			suggestedQuestions: "Questions suggérées :",
			online: "En ligne maintenant",
			poweredBy: "Propulsé par GPT-4 • Réponses instantanées",
			agentLabel: "Agent IA",
			suggestedList: [
				"Quels sont vos services IA ?",
				"Comment automatiser mon support client ?",
				"Quel est le coût d'un système RAG ?",
				"Comment intégrer un chatbot sur mon site ?",
			],
		},
		hero: {
			eyebrow: "Agence IA française · Paris & remote",
			chip: "Solutions IA sur mesure",
			title: "IA sur mesure pour entreprises françaises",
			subtitle:
				"Agence spécialisée RAG entreprise et agents LLM. 85%+ de précision mesurée, SLA 99.9%, déploiement en 4 à 8 semaines. BNP, Sanofi, Deloitte et Brevo nous font confiance.",
			ctaPrimary: "Réserver un appel 30 min",
			ctaSecondary: "Voir nos cas d'usage",
		},
		clients: {
			eyebrow: "Ils nous font confiance",
			title: "Des équipes qui livrent avec nous",
		},
		services: {
			eyebrow: "Nos services",
			title: "Quatre leviers IA pour votre entreprise",
			learnMoreCta: "En savoir plus",
			labels: {
				measuredBenefits: "Bénéfices mesurés",
			},
			rag: {
				title: "Systèmes RAG entreprise",
				shortDescription:
					"Transformez votre base de connaissances en avantage compétitif.",
				stat: "85%+ précision",
				description:
					"Génération augmentée par récupération qui intègre vos données propriétaires aux modèles de langage dernière génération.",
				longDescription:
					"Nos systèmes RAG entreprise combinent une technologie de récupération de pointe avec des modèles de langage puissants pour créer des systèmes intelligents qui comprennent et exploitent vos données propriétaires. Nous construisons des solutions sur mesure qui transforment votre base de connaissances en avantage concurrentiel, permettant des réponses précises et contextuelles qui génèrent de la valeur business.",
				features: [
					"Connecteurs personnalisés pour toutes les sources (SQL, NoSQL, cloud)",
					"Recherche sémantique avancée avec embeddings multi-vecteurs",
					"Traitement automatisé avec OCR et détection de structure",
					"Architecture haute disponibilité avec SLA 99.9%",
					"Indexation en temps réel et mises à jour incrémentielles",
					"Support multilingue avec récupération cross-linguale",
				],
				useCases: [
					"Q&R sur base de connaissances interne pour équipes",
					"Automatisation support client avec réponses contextuelles",
					"Analyse de documents juridiques et vérification conformité",
					"Découverte et synthèse d'articles de recherche",
					"Recherche catalogue produits et recommandations",
				],
				technologies: ["OpenAI", "LangChain", "Pinecone", "Weaviate", "Elasticsearch", "PostgreSQL"],
				details: [
					"Connecteurs personnalisés pour vos sources de données",
					"Optimisation de la recherche sémantique",
					"Pipeline automatisé de traitement documentaire",
					"Architecture haute disponibilité",
				],
				benefits: [
					"Augmentation de 85%+ de la précision des réponses",
					"Valorisation immédiate des bases de connaissances",
					"Taux d'hallucination quasi-nul",
					"Maintenance en temps réel du contexte métier",
				],
			},
			chatbots: {
				title: "Agents conversationnels",
				shortDescription:
					"Automatisez tier-1 support avec des chatbots qui comprennent vraiment.",
				stat: "-70% coûts support",
				description:
					"Chatbots nouvelle génération basés sur les LLMs avec compréhension contextuelle approfondie et fonctionnalités entreprise.",
				longDescription:
					"Nos agents conversationnels avancés exploitent les dernières technologies LLM pour créer des interactions naturelles et contextuelles qui semblent véritablement humaines. Nous concevons et déployons des chatbots intelligents qui comprennent l'intention, maintiennent le contexte et fournissent des réponses précises et utiles sur tous les points de contact client.",
				features: [
					"Déploiement multi-canal (web, mobile, Slack, Teams, WhatsApp)",
					"Personnalisation avancée du ton et du style par cas d'usage",
					"Support natif de 100+ langues avec conscience culturelle",
					"Tableau de bord analytique temps réel avec insights conversationnels",
					"Transfert humain transparent avec préservation du contexte",
					"Intégration avec CRM, ticketing et bases de connaissances",
				],
				useCases: [
					"Support client 24/7 avec résolution tier-1",
					"Qualification de leads et assistance commerciale",
					"Onboarding employés et helpdesk IT",
					"Recommandations produits e-commerce et suivi commandes",
					"Planification rendez-vous et triage santé",
				],
				technologies: ["GPT-4", "Claude", "Rasa", "Dialogflow", "LangChain", "WebSocket"],
				details: [
					"Déploiement multi-canal (web, mobile, API)",
					"Personnalisation avancée du ton et du style",
					"Capacités multilingues natives",
					"Analyse comportementale en temps réel",
				],
				benefits: [
					"Réduction de 70% des coûts de support",
					"Amélioration de 40% du score CSAT",
					"Support client 24/7 évolutif",
					"Génération automatisée d'insights clients",
				],
			},
			llm: {
				title: "Solutions LLM sur mesure",
				shortDescription:
					"GPT-4, Claude et Mistral déployés selon vos contraintes RGPD.",
				stat: "-40% coûts ops",
				description:
					"Implémentations personnalisées de modèles de langage exploitant GPT-4, Claude et LLaMA pour répondre à vos défis métier.",
				longDescription:
					"Nous architecturons et déployons des solutions LLM de niveau entreprise adaptées à vos besoins uniques. De la sélection de modèle et du fine-tuning au déploiement en production et au monitoring, nous gérons tous les aspects de l'intégration des grands modèles de langage dans vos opérations tout en garantissant sécurité, conformité et rapport coût-efficacité.",
				features: [
					"Fine-tuning et adaptation par domaine",
					"Inférence optimisée avec latence < 2s et stratégies de réduction des coûts",
					"Sécurité entreprise avec chiffrement et contrôles d'accès",
					"Monitoring continu avec dashboards et alertes",
					"Framework A/B testing pour comparaison de modèles",
					"Prompt engineering et optimisation automatisés",
				],
				useCases: [
					"Génération automatisée de rapports depuis données structurées",
					"Analyse de contrats et évaluation des risques",
					"Génération de code et documentation technique",
					"Synthèse dossiers médicaux et aide décision clinique",
					"Traitement documents financiers et détection fraude",
				],
				technologies: ["GPT-4", "Claude", "LLaMA", "Mistral", "Azure OpenAI", "AWS Bedrock"],
				details: [
					"Fine-tuning adapté à votre secteur",
					"Optimisation des coûts d'inférence et de latence",
					"Intégration sécurisée en entreprise",
					"Surveillance continue des performances",
				],
				benefits: [
					"Réduction de 40-60% des coûts opérationnels",
					"Automatisation du traitement documentaire complexe",
					"Mise sur le marché accélérée",
					"Traitement des données conforme au RGPD",
				],
			},
			agents: {
				title: "Agents autonomes multi-étapes",
				shortDescription:
					"Orchestrez des workflows complexes sans intervention humaine.",
				stat: "-80% tâches manuelles",
				description:
					"Agents IA auto-orchestrés propulsés par LangChain et AutoGPT pour l'automatisation des processus métier complexes.",
				longDescription:
					"Nos systèmes multi-agents emploient des agents IA autonomes qui collaborent pour résoudre des problèmes complexes en plusieurs étapes. En utilisant des frameworks comme LangChain et AutoGPT, nous créons des systèmes intelligents qui peuvent planifier, exécuter et adapter des workflows sans intervention humaine, transformant le fonctionnement de votre organisation.",
				features: [
					"Architecture LangChain et AutoGPT avec intégration d'outils",
					"Workflows auto-optimisants qui apprennent des patterns d'exécution",
					"Intégration transparente avec APIs et bases de données entreprise",
					"Monitoring temps réel avec traces d'exécution et debugging",
					"Protocoles de collaboration d'agents pour tâches complexes",
					"Garde-fous de sécurité et contrôles human-in-the-loop",
				],
				useCases: [
					"Workflows automatisés d'onboarding et vérification clients",
					"Orchestration intelligente de pipelines de données et ETL",
					"Recherche multi-étapes et intelligence concurrentielle",
					"Tests et QA automatisés avec capacités d'auto-réparation",
					"Optimisation supply chain et gestion inventaire",
				],
				technologies: ["LangChain", "AutoGPT", "CrewAI", "LangGraph", "ReAct", "Function Calling"],
				details: [
					"Architecture LangChain/AutoGPT",
					"Workflows auto-optimisants",
					"Intégration API entreprise",
					"Monitoring des performances en temps réel",
				],
				benefits: [
					"Automatisation complète des processus",
					"Réduction de 80% des tâches manuelles",
					"Prise de décision autonome auditée",
					"Scalabilité opérationnelle illimitée",
				],
			},
		},
		benefits: {
			eyebrow: "Pourquoi IgnitionAI",
			title: "Les chiffres qui comptent",
			items: [
				{
					stat: "85%+",
					label: "Précision RAG mesurée",
					description: "Sur nos déploiements en production, tous secteurs confondus.",
				},
				{
					stat: "99.9%",
					label: "SLA haute disponibilité",
					description: "Avec indexation incrémentielle et failover.",
				},
				{
					stat: "-40%",
					label: "Coûts opérationnels LLM",
					description: "Via optimisation d'inférence et choix de modèle.",
				},
				{
					stat: "-70%",
					label: "Coûts support client",
					description: "Tier-1 résolu par agents conversationnels.",
				},
				{
					stat: "4–8 sem.",
					label: "Du POC à la production",
					description: "Du premier appel de cadrage au système déployé.",
				},
				{
					stat: "100%",
					label: "Conforme RGPD",
					description: "Données hébergées en France/UE, audit trail complet.",
				},
			],
		},
		testimonials: {
			eyebrow: "Clients",
			title: "Ce que disent les équipes",
			emptySlot: "Emplacement réservé pour un témoignage client — à recueillir.",
			items: [
				{
					quote:
						"IgnitionAI a livré notre assistant RAG en 6 semaines. Aujourd'hui 45% des tickets tier-1 sont résolus sans intervention humaine.",
					author: "CTO",
					company: "ETI pharmaceutique (anonymisé)",
				},
				{
					quote:
						"Pipeline de fine-tuning mis en place de bout en bout. Notre recherche documentaire est passée de 47% à 89% de précision.",
					author: "Responsable data",
					company: "Groupe industriel (anonymisé)",
				},
				{
					quote: "",
					author: "",
					company: "",
				},
			],
		},
		process: {
			eyebrow: "Comment on travaille",
			title: "Notre processus en 4 étapes",
			steps: [
				{
					label: "Audit & cadrage",
					duration: "1 semaine",
					description:
						"Analyse de vos données, besoins et contraintes. Vous repartez avec un plan de POC concret.",
				},
				{
					label: "POC",
					duration: "2–3 semaines",
					description:
						"Prototype fonctionnel sur vos vraies données. Vous validez la précision et le fit avant d'aller plus loin.",
				},
				{
					label: "Production",
					duration: "2–4 semaines",
					description:
						"Déploiement sécurisé, monitoring, formation équipe. Votre système passe en prod.",
				},
				{
					label: "Run & optimise",
					duration: "Continu",
					description:
						"Itérations, fine-tuning, mises à jour de modèles. On reste engagés pendant que le système évolue.",
				},
			],
		},
		faqs: {
			eyebrow: "FAQ",
			title: "Questions fréquentes",
			items: [
				{
					question: "Combien coûte un projet IA chez IgnitionAI ?",
					answer:
						"Les projets vont typiquement de 15k€ (POC ciblé) à 120k€+ (RAG production avec intégrations). On chiffre à la valeur, pas aux jours-homme — vous avez un prix fixe avant de démarrer.",
				},
				{
					question: "Vous travaillez avec des PME ou uniquement des grands comptes ?",
					answer:
						"Les deux. On livre pour des PME (50 à 500 salariés) avec des déploiements ramassés, et pour des équipes grands comptes chez BNP, Sanofi, Deloitte. La stack scale, l'approche reste la même.",
				},
				{
					question: "Mes données restent-elles en Europe ?",
					answer:
						"Oui. On héberge sur des providers UE (OVH, Azure EU, AWS eu-west) et on peut déployer dans votre VPC ou on-prem. Conformité RGPD complète, DPA signé, audit trail sur chaque requête.",
				},
				{
					question: "RAG ou fine-tuning — quelle différence ?",
					answer:
						"Le RAG récupère vos documents au moment de la requête et les injecte dans le contexte du LLM — rapide à déployer, toujours à jour. Le fine-tuning apprend au modèle votre domaine — plus lent mais moins cher à l'échelle. On recommande l'un, l'autre ou les deux selon votre volume.",
				},
				{
					question: "Combien de temps pour passer d'un POC à la prod ?",
					answer:
						"4 à 8 semaines en moyenne. Le POC prend 2-3 semaines, le durcissement prod et l'intégration 2-4 semaines de plus. On a livré en 3 semaines comme en 4 mois — ça dépend de la profondeur d'intégration.",
				},
			],
		},
		cta: {
			title: "Prêt à lancer votre projet IA ?",
			subtitle:
				"30 minutes d'appel pour cadrer votre besoin. Aucun engagement, pas de pitch commercial — du conseil d'ingénieur.",
			primary: "Réserver un appel",
			secondary: "Nous contacter par email",
			chatLink: "Ou discutez avec Sophie, notre consultante IA",
		},
		realisations: {
			title: "Nos réalisations",
			subtitle:
				"Déploiements en production dans la pharma, la finance, l'industrie et le SaaS. Les chiffres d'abord, le marketing ensuite.",
			intro:
				"Chaque projet ci-dessous est en production. Les noms sont cités quand le client a accepté, anonymisés sinon. Chaque métrique est mesurée chez nous et validée par le client.",
			labels: {
				anonymised: "Client anonymisé",
				challenge: "Le défi",
				solution: "La solution",
				stack: "Stack",
			},
			items: [
				{
					sector: "ETI pharmaceutique",
					client: "anonymisé",
					challenge:
						"Équipes recherche qui perdent des heures chaque semaine à chercher des références d'études cliniques dans des archives documentaires.",
					solution:
						"RAG entreprise sur 12k documents internes, embeddings multi-vecteurs et récupération cross-linguale.",
					stack: ["OpenAI", "Weaviate", "LangChain", "Next.js"],
					metrics: [
						{ value: "62%", label: "Temps de recherche économisé" },
						{ value: "89%", label: "Précision de récupération" },
						{ value: "6 sem.", label: "Du POC à la prod" },
					],
					serviceSlug: "rag",
				},
				{
					sector: "SaaS e-commerce",
					client: "Brevo",
					challenge:
						"Support client tier-1 qui gère 4 000+ tickets/semaine, agents submergés par les questions répétitives.",
					solution:
						"Agent conversationnel multi-canal entraîné sur le help center + transfert humain transparent.",
					stack: ["GPT-4", "LangChain", "Slack", "Zendesk"],
					metrics: [
						{ value: "45%", label: "Tier-1 auto-résolu" },
						{ value: "-32%", label: "Temps moyen de résolution" },
						{ value: "CSAT +18%", label: "Satisfaction client" },
					],
					serviceSlug: "agents-conversationnels",
				},
				{
					sector: "Groupe industriel",
					client: "anonymisé",
					challenge:
						"Goulot d'étranglement sur l'analyse contractuelle — service juridique qui revoit 200+ contrats fournisseurs par trimestre à la main.",
					solution:
						"LLM fine-tuné sur les clauses contractuelles historiques + pipeline de classification des risques.",
					stack: ["Claude", "AWS Bedrock", "PostgreSQL"],
					metrics: [
						{ value: "-78%", label: "Temps de relecture par contrat" },
						{ value: "94%", label: "Précision de classification" },
						{ value: "4 sem.", label: "Du fine-tuning à la prod" },
					],
					serviceSlug: "llm",
				},
			],
			cta: {
				title: "Votre projet pourrait être le prochain",
				description:
					"Parlez-nous de votre cas d'usage. On vous dit en 30 minutes si l'IA est le bon outil et comment on le livrerait.",
				button: "Réserver un appel",
			},
		},
		blog: {
			title: "Blog technique",
			subtitle:
				"Notes d'ingénieurs sur le RAG, les LLMs et l'IA en production. Pas de bla-bla, du code qui tourne, des chiffres réels.",
			readMore: "Lire l'article",
			empty:
				"Articles à venir. Les premiers posts couvrent nos produits et les choix d'ingénierie derrière chacun.",
			plannedLabel: "À paraître",
			articles: [
				{
					slug: "ignitionrag",
					title: "IgnitionRAG",
					excerpt:
						"Le RAG production-grade sans six mois d'assemblage. Branchez votre clé LLM, importez vos docs, livrez un assistant sourcé en quelques minutes.",
					date: "Live · avril 2026",
					tags: ["Produit", "RAG", "BYOK"],
					planned: false,
				},
				{
					slug: "reinforcement-learning-framework",
					title: "IgnitionAI Framework",
					excerpt:
						"Le ML-Agents du JavaScript. Entraînez des agents RL dans le navigateur, déployez partout via ONNX. v0.1, MIT, 184+ tests.",
					date: "Live · v0.1",
					tags: ["Produit", "RL", "Open source", "TypeScript"],
					planned: false,
				},
				{
					slug: "youtube-channel",
					title: "Chaîne YouTube",
					excerpt:
						"Build-in-public AI engineering, en TypeScript. Plongées occasionnelles sur RAG, LangChain, LangGraph, agents et RL — quand un projet produit quelque chose qui vaut le coup d'être filmé.",
					date: "Live · @salim4n",
					tags: ["Contenu", "TypeScript", "Build in public"],
					planned: false,
				},
				{
					slug: "formation-genai",
					title: "GenAI Labs",
					excerpt:
						"Formation Agentic AI pour développeurs Node.js / React / Next.js. LangChain, LangGraph, RAG, évaluations, production. 750 € une fois, accès à vie, 14 jours satisfait ou remboursé.",
					date: "Live · 750 € à vie",
					tags: ["Produit", "Formation", "Agentic AI"],
					planned: false,
				},
				{
					slug: "rag-entreprise-guide-complet",
					title: "RAG entreprise : le guide complet",
					excerpt:
						"Architecture, stratégies d'embeddings, optimisation de la récupération et pièges en production. Basé sur 12+ systèmes RAG livrés.",
					date: "À paraître · T2 2026",
					tags: ["RAG", "Architecture"],
					planned: true,
				},
				{
					slug: "rgpd-llm-guide",
					title: "Déploiement LLM conforme RGPD en France",
					excerpt:
						"Hébergement légal, modèles de DPA, audit des flux de données et les 3 erreurs que nous voyons le plus souvent.",
					date: "À paraître · T2 2026",
					tags: ["RGPD", "LLM", "Conformité"],
					planned: true,
				},
				{
					slug: "agents-conversationnels-tier1",
					title: "Agents tier-1 qui marchent vraiment",
					excerpt:
						"Comment concevoir un chatbot qui résout 45% des tickets sans halluciner — le playbook qu'on a appris à la dure.",
					date: "À paraître · T3 2026",
					tags: ["Agents", "Support"],
					planned: true,
				},
			],
		},
		contactPage: {
			title: "Parlons-en",
			subtitle:
				"Le plus rapide, c'est de réserver un appel de 30 minutes. Vous pouvez aussi discuter avec Sophie, notre consultante IA, ou envoyer un message via le formulaire.",
			methods: [
				{
					label: "Réserver un appel",
					description: "30 minutes, visio, gratuit — calendrier direct.",
					cta: "Réserver sur Calendly",
				},
				{
					label: "Email",
					description: "Pour les RFP détaillés ou demandes de partenariat.",
					cta: "Ouvrir le client mail",
				},
				{
					label: "Discuter avec Sophie",
					description: "Notre consultante IA — réponses instantanées sur nos services.",
					cta: "Ouvrir le chat",
				},
			],
			formTitle: "Ou remplissez ce formulaire",
			formSubtitle: "Nous répondons sous un jour ouvré.",
			sophieTitle: "Ou discutez avec Sophie",
			sophieDescription:
				"Notre consultante IA répond instantanément sur nos services, les délais, les prix.",
		},
		aboutPage: {
			eyebrow: "À propos d'IgnitionAI",
		},
		serviceDetails: {
			overview: "Aperçu",
			features: "Fonctionnalités clés",
			useCases: "Cas d'usage",
			technologies: "Technologies",
			cta: {
				title: "Prêt à démarrer ?",
				description: "Discutons de comment ce service peut transformer votre entreprise.",
				button: "Nous contacter",
			},
		},
		contact: {
			firstName: "Prénom",
			firstNamePlaceholder: "Jean",
			lastName: "Nom",
			lastNamePlaceholder: "Dupont",
			email: "Email",
			emailPlaceholder: "jean.dupont@entreprise.com",
			phone: "Téléphone (facultatif)",
			phonePlaceholder: "+33 6 12 34 56 78",
			company: "Entreprise",
			companyPlaceholder: "Nom de votre entreprise",
			message: "Message",
			messagePlaceholder: "Parlez-nous de votre projet...",
			submit: "Envoyer le message",
			success: "Merci ! Nous vous recontacterons bientôt.",
		},
		about: {
			title: "À propos d'IgnitionAI",
			subtitle: "Cabinet de conseil IA spécialisé en applications métier pratiques.",
			description:
				"Cabinet de conseil IA focalisé sur les applications métier pratiques des modèles de langage et systèmes intelligents. Ingénieurs certifiés TensorFlow avec expérience en déploiement LLM entreprise.",
			mission: {
				title: "Notre mission",
				description:
					"Combler le fossé entre IA de pointe et besoins métier par des solutions pratiques et prêtes pour la production.",
			},
			expertise: {
				title: "Notre expertise",
				items: [
					"Ingénieurs certifiés TensorFlow avec expérience en déploiement LLM entreprise",
					"Expertise approfondie en systèmes RAG et optimisation de bases vectorielles",
					"Implémentation d'architectures multi-agents de niveau production",
					"Fine-tuning et développement de modèles personnalisés",
					"Architecture et déploiement de solutions IA de bout en bout",
				],
			},
			approach: {
				title: "Notre approche",
				description:
					"Création de valeur mesurable à travers des solutions IA soigneusement architecturées, sécurisées, évolutives et rentables.",
				items: [
					"Analyse des besoins et étude de faisabilité",
					"Preuve de concept et prototypage rapide",
					"Déploiement en production avec monitoring",
					"Optimisation continue et support",
				],
			},
			cta: {
				title: "Prêt à démarrer votre projet IA ?",
				description: "Discutons de comment transformer votre entreprise avec l'IA.",
				button: "Nous contacter",
			},
		},
	},
};

export type Locale = keyof typeof messages;
export type Messages = typeof messages.en;
