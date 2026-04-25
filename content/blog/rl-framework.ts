/**
 * IgnitionAI Framework — RL framework product page content.
 *
 * Sources:
 *   - Landing : https://ignitionai.dev/
 *   - Docs    : https://ignitionai.dev/docs
 *   - Repo    : https://github.com/IgnitionAI/ignition
 * Pulled 2026-04-25.
 *
 * Voice note:
 *   This article lives on the agency surface (ignitionai.fr) so the wrapper
 *   copy stays FR-first agency voice (sentence case, unicode → arrow on
 *   agency CTAs). Direct quotes from the framework keep their own house
 *   conventions: no emoji inside code, ASCII `->` in code, "184+ tests"
 *   precision, playful one-liner captions.
 */

type Cta = { label: string; href: string; external?: boolean };

type Algo = {
	name: string;
	type: string;
	description: string;
	useCase: string;
};

type Demo = { name: string; stack: string; algos: string };
type Pkg = { name: string; description: string };
type RuntimeStep = { label: string; description: string };
type OnnxTarget = { name: string; description: string };
type EnvMethod = { signature: string; description: string };

export type RlFrameworkContent = {
	eyebrow: string;
	title: string;
	tagline: string;
	subtitle: string;
	heroCtas: { primary: Cta; secondary: Cta };
	founderQuote: string;

	quickstartTitle: string;
	quickstartIntro: string;
	installCommand: string;
	quickstartCode: string;
	quickstartCaption: string;

	whyTitle: string;
	whyIntro: string;
	whyBullets: string[];
	whyQuote: string;

	algosTitle: string;
	algosIntro: string;
	algos: Algo[];
	algosFootnote: string;

	runtimeTitle: string;
	runtimeIntro: string;
	runtime: RuntimeStep[];
	runtimeQuote: string;

	onnxTitle: string;
	onnxIntro: string;
	onnxTargets: OnnxTarget[];

	envTitle: string;
	envIntro: string;
	envMethods: EnvMethod[];
	envQuote: string;

	demosTitle: string;
	demosIntro: string;
	demos: Demo[];

	packagesTitle: string;
	packagesIntro: string;
	packages: Pkg[];

	statusTitle: string;
	statusBullets: string[];

	finalCtaTitle: string;
	finalCtaSubtitle: string;
	finalCtas: { primary: Cta; secondary: Cta };
	support: string;
};

const GH_URL = "https://github.com/IgnitionAI/ignition";
const DOCS_URL = "https://ignitionai.dev/docs";
const LANDING_URL = "https://ignitionai.dev/";
const NPM_URL = "https://www.npmjs.com/package/ignitionai";

export const rlFrameworkContent: { fr: RlFrameworkContent; en: RlFrameworkContent } = {
	fr: {
		eyebrow: "Produit IgnitionAI · Open source",
		title: "IgnitionAI Framework",
		tagline: "Le ML-Agents du JavaScript",
		subtitle:
			"Entraînez des agents reinforcement learning directement dans le navigateur. Exportez en ONNX, déployez partout. v0.1 · MIT · 184+ tests.",
		heroCtas: {
			primary: { label: "Voir sur GitHub", href: GH_URL, external: true },
			secondary: { label: "Lire la documentation", href: DOCS_URL, external: true },
		},
		founderQuote:
			"Pas de code de réseau de neurones. Pas de tuning d'hyperparamètres. Pas de fichiers de config. Décrivez votre monde, appelez `train()`, et le framework s'occupe du reste.",

		quickstartTitle: "Entraîner votre premier agent en 7 lignes",
		quickstartIntro:
			"Aucun GPU, aucun cluster, aucun Python. Vous installez trois packages, vous appelez `train()`, l'agent apprend.",
		installCommand:
			"npm install @ignitionai/core @ignitionai/backend-tfjs @ignitionai/environments",
		quickstartCode: `import { IgnitionEnvTFJS } from '@ignitionai/backend-tfjs';
import { CartPoleEnv } from '@ignitionai/environments';

const cartpole = new CartPoleEnv();
const env = new IgnitionEnvTFJS(cartpole);

env.train('dqn');
// env.infer();
// env.setSpeed(50);`,
		quickstartCaption:
			"That's it. The agent learns. The pole stays up.",

		whyTitle: "Pourquoi ce framework existe",
		whyIntro:
			"99 % du reinforcement learning vit en Python. Les devs JavaScript qui font du jeu, du 3D ou de l'agent IA dans le navigateur n'ont jamais eu d'équivalent à Unity ML-Agents — jusqu'ici.",
		whyBullets: [
			"Tout en TypeScript strict, lisible, refactorable.",
			"Pas de serveur d'entraînement à provisionner — le navigateur suffit.",
			"Boucle d'entraînement découplée de la boucle de rendu : votre `<Canvas>` reste à 60 fps.",
			"Architecture monorepo modulaire : prenez le `core`, l'algo qui vous va, l'environnement qui colle.",
		],
		whyQuote:
			"The JavaScript answer to Unity's ML-Agents.",

		algosTitle: "Trois algorithmes, une seule API",
		algosIntro:
			"Vous changez d'algorithme avec une chaîne de caractères. Le framework déduit la forme du réseau de votre première observation.",
		algos: [
			{
				name: "DQN",
				type: "Value-based · off-policy",
				description: "L'algo par défaut pour les espaces d'actions discrets.",
				useCase: "Pathfinding, jeux à actions discrètes, contrôle simple.",
			},
			{
				name: "PPO",
				type: "Policy gradient · on-policy",
				description: "Plus stable sur les politiques complexes, training-critical.",
				useCase: "Agents 3D, contrôle continu, environnements physiques.",
			},
			{
				name: "Q-Table",
				type: "Tabulaire",
				description: "L'algo classique, lisible, déterministe.",
				useCase: "Petits mondes-grille entièrement observables (GridWorld 7×7).",
			},
		],
		algosFootnote: "Switch syntax : `env.train('ppo')`. Tout est typé.",

		runtimeTitle: "Browser-native — WebGPU d'abord",
		runtimeIntro:
			"TensorFlow.js sélectionne automatiquement le meilleur backend disponible. Vous ne configurez rien.",
		runtime: [
			{ label: "WebGPU", description: "Le chemin rapide quand le navigateur le supporte." },
			{ label: "WebGL", description: "Fallback GPU sur tout navigateur moderne." },
			{ label: "WASM", description: "Fallback CPU rapide, sans drivers." },
			{ label: "CPU", description: "Le filet de sécurité ultime — toujours dispo." },
		],
		runtimeQuote:
			"Turbo training : `env.setSpeed(50)` accélère la convergence jusqu'à 50× en mode batch.",

		onnxTitle: "Train → ONNX → deploy anywhere",
		onnxIntro:
			"Une fois l'agent entraîné, vous exportez en ONNX. Le même `.onnx` tourne dans tous les runtimes du marché.",
		onnxTargets: [
			{ name: "Unity", description: "Via Sentis (anciennement Barracuda)." },
			{ name: "Unreal Engine", description: "Via NNE (Neural Network Engine)." },
			{ name: "Python", description: "Via onnxruntime, pour vos pipelines existants." },
			{ name: "C++", description: "Via onnxruntime C++ API, embedded ou serveur." },
			{ name: "Edge devices", description: "Smartphones, Raspberry Pi, microcontrôleurs ONNX-compatibles." },
		],

		envTitle: "Cinq méthodes, zéro boilerplate",
		envIntro:
			"Pour brancher votre propre environnement, vous implémentez l'interface `TrainingEnv`. Cinq méthodes plus une liste d'actions.",
		envMethods: [
			{ signature: "observe()", description: "Renvoie l'état courant comme tableau de nombres." },
			{ signature: "step(action)", description: "Applique l'action, met à jour le monde." },
			{ signature: "reward()", description: "Calcule la récompense pour l'état courant." },
			{ signature: "done()", description: "Renvoie true si l'épisode est terminé." },
			{ signature: "reset()", description: "Remet l'environnement à l'état initial." },
		],
		envQuote:
			"The framework deduces the network shape from your first observation.",

		demosTitle: "Six démos jouables",
		demosIntro:
			"Chaque démo est un agent qui apprend, en direct, dans la page de doc. Pas de vidéo, pas de mockup — du code qui tourne.",
		demos: [
			{ name: "GridWorld", stack: "Canvas 2D", algos: "Q-Table · DQN · PPO" },
			{ name: "CartPole", stack: "Canvas 2D", algos: "DQN · PPO" },
			{ name: "MountainCar", stack: "Canvas 2D", algos: "DQN · PPO" },
			{ name: "CartPole 3D", stack: "React Three Fiber", algos: "DQN · PPO" },
			{ name: "Car Circuit", stack: "R3F + Physics", algos: "DQN · PPO" },
			{ name: "Drone Navigation", stack: "R3F + Physics", algos: "DQN" },
		],

		packagesTitle: "Architecture monorepo — choisissez ce qu'il vous faut",
		packagesIntro:
			"Cinq packages npm, un umbrella `ignitionai` pour l'install rapide. Tout TypeScript, tout open source.",
		packages: [
			{
				name: "@ignitionai/core",
				description: "L'interface `IgnitionEnv`, les types, les abstractions. Aucune dépendance ML.",
			},
			{
				name: "@ignitionai/backend-tfjs",
				description: "Implémentations DQN, PPO, Q-Table sur TensorFlow.js.",
			},
			{
				name: "@ignitionai/backend-onnx",
				description: "Export `.onnx` des agents entraînés vers tous les runtimes.",
			},
			{
				name: "@ignitionai/environments",
				description: "GridWorld, CartPole, MountainCar — environnements clé-en-main.",
			},
			{
				name: "@ignitionai/storage",
				description: "Persistence des modèles via HuggingFace Hub.",
			},
		],

		statusTitle: "Statut · v0.1 · MIT",
		statusBullets: [
			"Première release publique — `v0.1`.",
			"Licence MIT, code 100 % open source sur GitHub.",
			"184+ tests Vitest, CI/CD GitHub Actions verts à chaque push.",
			"TypeScript strict mode partout — pas un `any` qui traîne.",
			"v0.2.0-dev en cours : nouveau site Nextra, démo physique, identité de marque.",
		],

		finalCtaTitle: "Star le repo, lancez votre premier agent",
		finalCtaSubtitle:
			"Si vous faites du jeu, du 3D créatif, du jumeau numérique ou de l'agent web — c'est le bon moment de tester.",
		finalCtas: {
			primary: { label: "Voir sur GitHub", href: GH_URL, external: true },
			secondary: { label: "Lire la doc", href: DOCS_URL, external: true },
		},
		support: "Le projet est solo, maintenu par Salim Laimeche. Issues et PR bienvenues.",
	},

	en: {
		eyebrow: "IgnitionAI product · Open source",
		title: "IgnitionAI Framework",
		tagline: "The ML-Agents of the JavaScript ecosystem",
		subtitle:
			"Train reinforcement learning agents directly in the browser. Export to ONNX, deploy anywhere. v0.1 · MIT · 184+ tests.",
		heroCtas: {
			primary: { label: "View on GitHub", href: GH_URL, external: true },
			secondary: { label: "Read the docs", href: DOCS_URL, external: true },
		},
		founderQuote:
			"No neural network code. No hyperparameter tuning. No config files. Describe your world, call `train()`, and the framework does the rest.",

		quickstartTitle: "Train your first agent in 7 lines",
		quickstartIntro:
			"No GPU, no cluster, no Python. Install three packages, call `train()`, the agent learns.",
		installCommand:
			"npm install @ignitionai/core @ignitionai/backend-tfjs @ignitionai/environments",
		quickstartCode: `import { IgnitionEnvTFJS } from '@ignitionai/backend-tfjs';
import { CartPoleEnv } from '@ignitionai/environments';

const cartpole = new CartPoleEnv();
const env = new IgnitionEnvTFJS(cartpole);

env.train('dqn');
// env.infer();
// env.setSpeed(50);`,
		quickstartCaption:
			"That's it. The agent learns. The pole stays up.",

		whyTitle: "Why this framework exists",
		whyIntro:
			"99% of reinforcement learning lives in Python. JavaScript devs building games, 3D scenes, or browser AI agents never had an equivalent to Unity ML-Agents — until now.",
		whyBullets: [
			"All TypeScript strict, readable, refactorable.",
			"No training server to provision — the browser is enough.",
			"Training loop decoupled from render loop: your `<Canvas>` stays at 60 fps.",
			"Modular monorepo: take the `core`, the algo you want, the env you need.",
		],
		whyQuote: "The JavaScript answer to Unity's ML-Agents.",

		algosTitle: "Three algorithms, one API",
		algosIntro:
			"Switch algorithms with a string. The framework infers the network shape from your first observation.",
		algos: [
			{
				name: "DQN",
				type: "Value-based · off-policy",
				description: "The default for discrete action spaces.",
				useCase: "Pathfinding, discrete-action games, simple control.",
			},
			{
				name: "PPO",
				type: "Policy gradient · on-policy",
				description: "More stable on complex policies, training-critical setups.",
				useCase: "3D agents, continuous control, physics-based environments.",
			},
			{
				name: "Q-Table",
				type: "Tabular",
				description: "The classic — readable, deterministic, no neural net.",
				useCase: "Small fully-observable grid worlds (GridWorld 7×7).",
			},
		],
		algosFootnote: "Switch syntax: `env.train('ppo')`. Fully typed.",

		runtimeTitle: "Browser-native — WebGPU first",
		runtimeIntro:
			"TensorFlow.js auto-selects the best available backend. You configure nothing.",
		runtime: [
			{ label: "WebGPU", description: "The fast path when the browser supports it." },
			{ label: "WebGL", description: "GPU fallback on every modern browser." },
			{ label: "WASM", description: "Fast CPU fallback, no drivers needed." },
			{ label: "CPU", description: "The ultimate safety net — always available." },
		],
		runtimeQuote:
			"Turbo training: `env.setSpeed(50)` accelerates convergence up to 50× in batch mode.",

		onnxTitle: "Train -> ONNX -> deploy anywhere",
		onnxIntro:
			"Once the agent is trained, export to ONNX. The same `.onnx` runs across every runtime on the market.",
		onnxTargets: [
			{ name: "Unity", description: "Via Sentis (formerly Barracuda)." },
			{ name: "Unreal Engine", description: "Via NNE (Neural Network Engine)." },
			{ name: "Python", description: "Via onnxruntime, plug into existing pipelines." },
			{ name: "C++", description: "Via onnxruntime C++ API, embedded or server-side." },
			{ name: "Edge devices", description: "Phones, Raspberry Pi, ONNX-compatible microcontrollers." },
		],

		envTitle: "Five methods, zero boilerplate",
		envIntro:
			"To plug in your own environment, implement the `TrainingEnv` interface. Five methods plus an action list.",
		envMethods: [
			{ signature: "observe()", description: "Returns the current state as a numeric array." },
			{ signature: "step(action)", description: "Applies the action, advances the world." },
			{ signature: "reward()", description: "Computes the reward for the current state." },
			{ signature: "done()", description: "Returns true if the episode is over." },
			{ signature: "reset()", description: "Resets the environment to its initial state." },
		],
		envQuote: "The framework deduces the network shape from your first observation.",

		demosTitle: "Six playable demos",
		demosIntro:
			"Every demo is a live agent learning right inside the docs page. No video, no mockup — code that runs.",
		demos: [
			{ name: "GridWorld", stack: "Canvas 2D", algos: "Q-Table · DQN · PPO" },
			{ name: "CartPole", stack: "Canvas 2D", algos: "DQN · PPO" },
			{ name: "MountainCar", stack: "Canvas 2D", algos: "DQN · PPO" },
			{ name: "CartPole 3D", stack: "React Three Fiber", algos: "DQN · PPO" },
			{ name: "Car Circuit", stack: "R3F + Physics", algos: "DQN · PPO" },
			{ name: "Drone Navigation", stack: "R3F + Physics", algos: "DQN" },
		],

		packagesTitle: "Monorepo architecture — pick what you need",
		packagesIntro:
			"Five npm packages, one umbrella `ignitionai` for the quick install. All TypeScript, all open source.",
		packages: [
			{
				name: "@ignitionai/core",
				description: "The `IgnitionEnv` interface, types, abstractions. Zero ML dependencies.",
			},
			{
				name: "@ignitionai/backend-tfjs",
				description: "DQN, PPO, Q-Table implementations on TensorFlow.js.",
			},
			{
				name: "@ignitionai/backend-onnx",
				description: "Export trained agents to `.onnx` for every runtime.",
			},
			{
				name: "@ignitionai/environments",
				description: "GridWorld, CartPole, MountainCar — ready-to-use envs.",
			},
			{
				name: "@ignitionai/storage",
				description: "Model persistence via HuggingFace Hub.",
			},
		],

		statusTitle: "Status · v0.1 · MIT",
		statusBullets: [
			"First public release — `v0.1`.",
			"MIT license, 100% open source on GitHub.",
			"184+ Vitest tests, GitHub Actions CI/CD green on every push.",
			"TypeScript strict mode everywhere — no rogue `any`.",
			"v0.2.0-dev in progress: new Nextra docs site, physics demo, brand identity.",
		],

		finalCtaTitle: "Star the repo, ship your first agent",
		finalCtaSubtitle:
			"If you build games, creative 3D, digital twins or browser agents — now is a good time to try.",
		finalCtas: {
			primary: { label: "View on GitHub", href: GH_URL, external: true },
			secondary: { label: "Read the docs", href: DOCS_URL, external: true },
		},
		support: "Solo project, maintained by Salim Laimeche. Issues and PRs welcome.",
	},
};

export const RL_FRAMEWORK_LINKS = {
	github: GH_URL,
	docs: DOCS_URL,
	landing: LANDING_URL,
	npm: NPM_URL,
};
