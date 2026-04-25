# Restructure plan — Landing IgnitionAI calquée sur Open PRO

**Source structurelle :** [`~/Desktop/open-pro-next/`](../../../../../../Desktop/open-pro-next/) (Cruip Open PRO, Next 16 + Tailwind v4).
**Entrées du plan :** [MARKETING-SEO-AUDIT.md](MARKETING-SEO-AUDIT.md) + voice rules IgnitionAI (sentence case FR, un mot "IgnitionAI", numéros spécifiques, emoji = rhythm markers).
**Scope :** plan uniquement — aucune modification de fichier source.

---

## 1. Structure Open PRO — ce qu'on copie

### 1.1 Arbo app router
```
app/
├── (default)/                    # group routes sans préfixe URL
│   ├── layout.tsx                # layout shared (header global)
│   ├── page.tsx                  # home: assemble les sections
│   ├── services/
│   │   ├── rag/page.tsx
│   │   ├── agents-conversationnels/page.tsx
│   │   ├── llm/page.tsx
│   │   └── agents-autonomes/page.tsx
│   ├── realisations/page.tsx     # ex-clients + cas d'usage chiffrés
│   ├── a-propos/page.tsx
│   └── contact/page.tsx
├── (en)/                         # ou app/en/ selon choix hreflang
│   └── …mêmes routes…
├── api/                          # routes existantes (chat, openai, vectors)
├── layout.tsx                    # root layout : metadataBase + fonts
├── robots.ts                     # NEW (audit A1)
├── sitemap.ts                    # NEW (audit A2)
└── not-found.tsx                 # NEW
```

### 1.2 Composants à créer (mirror Open PRO)
```
components/
├── ui/
│   ├── header.tsx                # nav sticky + dropdown Resources
│   ├── mobile-menu.tsx
│   ├── footer.tsx                # refonte footer actuel
│   └── logo.tsx                  # SVG inline, remplace GIF 974 KB
├── page-illustration.tsx         # blurred shapes background décoratif
├── spotlight.tsx                 # carte avec effet cursor mouse-x/y
├── hero-home.tsx                 # hero avec gradient text animé + 2 CTA
├── clients.tsx                   # logo wall animé (garde motion carousel)
├── workflows.tsx                 # grid 3 cards spotlight — services
├── features.tsx                  # grid 6 features + image illustrative
├── testimonials.tsx              # NEW — slider témoignages clients
├── benefits.tsx                  # chiffres preuves (85%, SLA, -40%, etc.)
├── timeline.tsx                  # processus 4 étapes (audit → POC → prod → run)
├── faqs.tsx                      # questions fréquentes
└── cta.tsx                       # call-to-action final
```

### 1.3 Grille visuelle Open PRO
- `max-w-6xl mx-auto px-4 sm:px-6` partout.
- Dark theme only : `bg-gray-950` body + `text-gray-200` base.
- Font system : **Inter** (sans) + **Nacelle** (display, woff2 self-hosted).
- Accent unique : `indigo-500`/`indigo-200` (on remplacera par la flamme orange d'IgnitionAI — voir 2.2).
- Text scale custom dans `@theme` (text-xs … text-7xl avec line-heights + letter-spacings explicites).
- 2 animations signature :
  - `animate-gradient` (texte hero/h2 qui shimmer en continu sur 6s).
  - `shine` (reflets en déplacement sur CTAs).
- AOS pour scroll fade-up (`data-aos="fade-up" data-aos-delay={200}`).
- Spotlight cards (mouse-tracking radial gradient) sur les 3 services.

---

## 2. Ce qu'on adapte pour IgnitionAI

### 2.1 Mapping sections Open PRO → IgnitionAI

| # | Open PRO | IgnitionAI v2 | Objectif SEO / copy |
|---|---|---|---|
| 1 | `<PageIllustration />` | idem (fond décoratif) | Ambiance premium sans coût layout |
| 2 | `<Hero />` "AI-driven tools for product teams" | `<Hero />` **"IA sur mesure pour entreprises françaises"** | H1 FR keyword-rich, numéros + preuve BNP/Sanofi sous le fold |
| 3 | (absent) | `<Clients />` — logos BNP/Brevo/Deloitte/Sanofi **directement sous hero** | Trust signal immédiat (audit A13) |
| 4 | `<Workflows />` 3 cards spotlight | `<Services />` **4 cards** (RAG, Agents, LLM, Multi-agents) | Remplace les cards gradient actuelles, ajoute lien vers `/services/*` |
| 5 | `<Features />` 6 items icône + image | `<Benefits />` **6 bénéfices chiffrés** (85% précision, SLA 99.9%, -40% coûts, etc.) | Ressort les métriques cachées dans modales (audit A17) |
| 6 | `<SplitCarousel />` galerie | `<Testimonials />` **3 citations clients** + logo | Social proof (audit A13) |
| 7 | `<Pricing />` plans | `<Process />` **timeline 4 étapes** (Audit → POC → Prod → Run) | Pas de pricing public chez IgnitionAI; on affiche le process |
| 8 | (FAQ page séparée) | `<Faqs />` **inline home** — 5 questions clés | Cocon sémantique + rich results potentiel |
| 9 | `<Cta />` | `<Cta />` **"Discutons de votre projet IA"** → ouvre chat Sophie | 1 CTA final clair (audit A11) |

### 2.2 Design tokens (divergences assumées vs Open PRO)

| Token | Open PRO | IgnitionAI v2 | Raison |
|---|---|---|---|
| Accent primary | `indigo-500` | `orange-500` ou gradient `from-orange-500 to-amber-400` | Flamme = brand core, on la refond propre en SVG |
| Accent secondary | `indigo-200` | `blue-400` (héritage navy actuel) | Cohérence avec `#0a192f` historique |
| Background | `gray-950` | `#050914` (navy-black) | Plus brand, moins neutre |
| Display font | Nacelle (commercial, license req) | **Geist** ou **Sora** (open, déjà proche) | Évite les soucis de licence Nacelle |
| Body font | Inter | Inter (garder) | OK |

> À valider : soit on achète la license Nacelle et on matche Open PRO pixel-près, soit on swap vers Geist/Sora. Recommandation = **Geist**, gratuit, très proche visuellement, déjà dans l'écosystème Vercel.

### 2.3 Hiérarchie HTML (fix audit)

```
<body>
  <Header />                                 # nav fixed, pas de H
  <main>
    <Hero>
      <h1>IA sur mesure pour entreprises françaises</h1>  # UNIQUE h1
    </Hero>
    <Clients>
      <h2 className="sr-only">Ils nous font confiance</h2>  # visible visuellement via éyebrow
    </Clients>
    <Services>
      <h2>Nos services</h2>
      <h3>Systèmes RAG entreprise</h3>       # ×4
    </Services>
    <Benefits>
      <h2>Les chiffres qui comptent</h2>
      <h3>×6 bénéfices</h3>
    </Benefits>
    <Testimonials>
      <h2>Ce que disent nos clients</h2>
    </Testimonials>
    <Process>
      <h2>Notre processus en 4 étapes</h2>
      <h3>×4</h3>
    </Process>
    <Faqs>
      <h2>Questions fréquentes</h2>
      <h3>×5</h3>
    </Faqs>
    <Cta>
      <h2>Discutons de votre projet IA</h2>
    </Cta>
  </main>
  <Footer />
</body>
```

Corrige d'un coup les issues audit #10 (h2 cassé), #14 (alts), et pose le cocon sémantique pour les 4 pages `/services/*` (audit A12).

---

## 3. Copy bilingue (FR canonical → EN)

### 3.1 Hero (remplace [lib/i18n/messages.ts:337-341](lib/i18n/messages.ts:337))

**Eyebrow** (petit tag au-dessus du h1) :
- FR : `Agence IA française · Paris & remote`
- EN : `French AI agency · Paris & remote`

**H1** :
- FR : `IA sur mesure pour entreprises françaises`
- EN : `Custom AI for enterprise teams`

**Subtitle** :
- FR : `Agence spécialisée RAG entreprise et agents LLM. 85%+ de précision mesurée, SLA 99.9%, déploiement en 4 à 8 semaines. BNP, Sanofi, Deloitte et Brevo nous font confiance.`
- EN : `Specialized in enterprise RAG and LLM agents. 85%+ measured accuracy, 99.9% SLA, 4–8 week delivery. Trusted by BNP, Sanofi, Deloitte and Brevo.`

**CTA primary** :
- FR : `Réserver un appel 30 min` → ancre `#contact`
- EN : `Book a 30-min call`

**CTA secondary** :
- FR : `Voir nos cas d'usage` → `/realisations`
- EN : `See case studies`

Voice rules appliquées : sentence case, un mot "IgnitionAI", 3 numéros spécifiques (85%, 99.9%, 4-8), 4 preuves nommées, pas d'emoji dans le hero (réservés aux rhythm markers plus bas).

### 3.2 Cards Services (remplace le grid existant de [app/page.tsx:74-178](app/page.tsx:74))

Eyebrow section : `Nos services` / `Our services`
H2 section : `Quatre leviers IA pour votre entreprise` / `Four AI levers for your business`

| Card | Titre FR | Titre EN | One-liner FR | Stat carte |
|---|---|---|---|---|
| 1 | Systèmes RAG entreprise | Enterprise RAG systems | Transformez votre base de connaissances en avantage compétitif. | `85%+ précision` |
| 2 | Agents conversationnels | Conversational agents | Automatisez tier-1 support avec des chatbots qui comprennent vraiment. | `-70% coûts support` |
| 3 | Solutions LLM sur mesure | Custom LLM solutions | GPT-4, Claude, Mistral déployés selon vos contraintes RGPD. | `-40% coûts ops` |
| 4 | Agents autonomes multi-étapes | Multi-step autonomous agents | Orchestrez des workflows complexes sans intervention humaine. | `-80% tâches manuelles` |

CTA carte : `En savoir plus →` / `Learn more →` — **localisé** (fix audit #6).
Chaque card lie vers `/services/{slug}` (fix audit #15).

### 3.3 Benefits (remplace "Pourquoi choisir IgnitionAI")

Eyebrow : `Pourquoi IgnitionAI` / `Why IgnitionAI`
H2 : `Les chiffres qui comptent` / `Numbers that matter`

6 cards 2×3 :
1. **85%+** · Précision RAG mesurée / RAG accuracy measured
2. **99.9%** · SLA haute disponibilité / HA uptime SLA
3. **-40%** · Coûts opérationnels LLM / LLM ops cost reduction
4. **-70%** · Coûts support client / Customer support costs
5. **4-8 sem.** · Du POC à la production / POC to production
6. **100% RGPD** · Données hébergées FR/EU / EU-hosted data

### 3.4 Testimonials

3 citations. Exemple format :

> "IgnitionAI a livré notre assistant RAG en 6 semaines. Aujourd'hui, 45% des tickets tier-1 sont résolus sans intervention humaine."
>
> — Prénom Nom, CTO, Nom Entreprise

Même si tu n'as pas de quote client réelle, tu peux lancer avec 2 cas anonymisés : "ETI pharmaceutique — 62% temps de recherche documentaire économisé sur 12 mois" + 1 vraie quote à recueillir. Ne pas inventer de noms.

### 3.5 Process (timeline 4 étapes)

H2 : `Notre processus en 4 étapes` / `Our 4-step process`

1. **Audit & cadrage** — 1 semaine · Analyse de vos données, besoins et contraintes / 1 week · Data, needs, constraints audit
2. **POC** — 2-3 semaines · Prototype fonctionnel sur vos données / 2-3 weeks · Working prototype on your data
3. **Production** — 2-4 semaines · Déploiement sécurisé, monitoring, formation équipe / 2-4 weeks · Secure deployment, monitoring, team training
4. **Run & optimise** — Continu · Itérations, fine-tuning, MAJ modèles / Ongoing · Iterations, fine-tuning, model upgrades

### 3.6 FAQ (5 questions)

1. Combien coûte un projet IA chez IgnitionAI ? / How much does an AI project cost?
2. Vous travaillez avec des PME ou uniquement des grands comptes ? / Do you work with SMBs or only enterprise?
3. Mes données restent-elles en Europe ? / Do my data stay in Europe?
4. Quelle différence entre RAG et fine-tuning ? / RAG vs fine-tuning, what's the difference?
5. Combien de temps pour passer d'un POC à la prod ? / How long from POC to production?

Chaque réponse = 2-3 phrases, sentence case, numéros spécifiques. **Chaque FAQ alimente le JSON-LD `FAQPage`** (bonus rich results Google).

### 3.7 CTA final

H2 FR : `Prêt à lancer votre projet IA ?`
Subtitle FR : `30 minutes d'appel gratuit pour cadrer votre besoin. Aucun engagement.`
CTA primary : `Réserver un appel` → Calendly/chat Sophie.
CTA secondary : `contact@ignitionai.fr` (lien mailto — audit A23).

---

## 4. Intégration audit SEO dans la restructure

Les actions de l'audit se branchent **naturellement** sur la structure Open PRO :

| Action audit | Branchement dans la restructure |
|---|---|
| **A1-A2** robots + sitemap | Nouveaux `app/robots.ts` + `app/sitemap.ts` avec entrées pour `/`, `/en`, `/services/*`, `/realisations`, `/a-propos`, `/contact` |
| **A3** favicon SVG | Ajout `public/favicon.svg` + `public/icon.png` 512² + `public/apple-icon.png` 180² — remplace `ignition_flame.gif` dans `<Logo />` |
| **A4** OG image statique | `public/og-image.png` 1200×630 avec flamme + tagline FR |
| **A5** metadataBase + title + alternates | Dans `app/layout.tsx` root + metadata par route `/services/*` |
| **A6** html lang dynamique | Route groups `(fr)` / `(en)` + `lang` en prop de layout |
| **A7** JSON-LD | `components/structured-data.tsx` : `Organization` root + `Service` par page service + `FAQPage` sur home |
| **A8** CTA carte localisé | Intégré directement dans `<Services />` |
| **A9** email fallback | Corrigé en même temps que le refacto `<ContactChat />` |
| **A10** brand "IgnitionAI" un mot | Pass global dans `messages.ts` + tous les `<Logo />` |
| **A11** hero réécrit | Cf. 3.1 |
| **A12** pages services | 4 routes créées (cf. 1.1) |
| **A13** témoignages | Section `<Testimonials />` (cf. 3.4) |
| **A14** sentence case | Pass complet sur `messages.fr` |
| **A15** H2 features fixé | `<Benefits />` avec `h2` single-string |
| **A16** alts | `<Logo />` utilise `alt=""` (décoratif, texte à côté) |
| **A17** chiffres hero | Déjà dans le subtitle (cf. 3.1) + section `<Benefits />` dédiée |
| **A20** viewport/themeColor | Export `viewport` dans root layout |
| **A21** prefers-reduced-motion | Wrap AOS + gradient animations avec `useReducedMotion` |
| **A22** emoji diet | Welcome Sophie passe de 7 emojis à 2 rhythm markers |
| **A23** email en clair | Dans `<Cta />` + `<Footer />` |
| **A24** blog en nav | Header dropdown "Resources" → Blog externe |

---

## 5. Ordre d'implémentation recommandé

**Phase 1 — Squelette Open PRO (2 jours)**
1. Copier la structure CSS : `app/css/style.css` + `additional-styles/` + import Tailwind v4 theme.
2. Installer `@headlessui/react`, `aos`, fonts Geist (ou Nacelle si license).
3. Créer `components/ui/{header,footer,mobile-menu,logo}.tsx` + `components/page-illustration.tsx` + `components/spotlight.tsx`.
4. Route group `app/(default)/layout.tsx` qui inclut `<Header />`.
5. Migration `app/layout.tsx` root : metadataBase + fonts + themeColor + JSON-LD Organization.
6. Livrables annexes : `app/robots.ts`, `app/sitemap.ts`, `public/favicon.svg`, `public/og-image.png`.

**Phase 2 — Home sections (2 jours)**
7. `<Hero />` avec nouveau copy FR + gradient text.
8. `<Clients />` déplacé sous hero avec les 4 logos (reuse logique `framer-motion` ou passer à CSS pur).
9. `<Services />` 4 cards Spotlight, chacune linkant `/services/{slug}` + `t.services.cta.learnMore` localisé.
10. `<Benefits />` 6 cartes chiffres.
11. `<Testimonials />` (placeholder 2 cas anonymes + 1 slot vide).
12. `<Process />` timeline 4 étapes.
13. `<Faqs />` 5 questions + `FAQPage` JSON-LD.
14. `<Cta />` avec CTA + email clair.
15. Wire `app/(default)/page.tsx` assemblant les 9 sections dans l'ordre.

**Phase 3 — Pages services (1 jour)**
16. Template `app/(default)/services/[slug]/page.tsx` générant RAG, Agents, LLM, Multi-agents depuis `messages.ts` → exploite les `longDescription`, `features`, `useCases`, `technologies`, `benefits` existants.
17. JSON-LD `Service` par page.
18. Metadata par page (title, description, canonical, og).

**Phase 4 — Polish & i18n routing (1 jour)**
19. Route group `(en)` ou middleware de détection `Accept-Language`.
20. `alternates.languages` dans sitemap + metadata.
21. Pass voice rules complet sur `messages.ts` FR (sentence case, brand un mot).
22. Audit Lighthouse (cible : Perf ≥ 90, SEO ≥ 95, a11y ≥ 95).
23. Décommissionner `components/*` v1 non utilisés (vector-db-button, chat-button doublon, etc.).

**Phase 5 — Témoignages & contenu réel (continu)**
24. Collecter 2 quotes clients réelles (BNP, Sanofi, Brevo) + remplacer placeholders.
25. Brancher `<Testimonials />` sur un CMS ou MDX (open-pro utilise `content/`).
26. Démarrer blog intégré (`/blog` alimenté en MDX) pour le cocon SEO long-terme.

---

## 6. Points de vigilance

- **License Nacelle** : Open PRO inclut la police Nacelle. Si tu pars sur le free template (Open React Template) et pas le pro, Nacelle n'est pas fournie. **Recommandation : Geist** (open source, Vercel) qui donne un rendu 95% identique.
- **Tailwind v4 vs v3.4** : Open PRO est déjà en v4 (`@import 'tailwindcss'` + `@theme {}`). Ton projet est en v3.4 d'après le brief. Deux options :
  - a) Upgrader à Tailwind 4 (breaking changes : `@theme`, nouvelle config, plugins forms/typography en `@plugin`). **Recommandé** pour garder la cohérence Open PRO.
  - b) Rester en v3.4 et porter les tokens du `@theme` dans `tailwind.config.ts`. Plus de friction ensuite.
- **AOS** ajoute ~15 KB gzip — validable mais surveille Lighthouse. Alternative : Intersection Observer maison (30 lignes).
- **Spotlight mouse-tracking** : utilise `requestAnimationFrame` sinon ça saccade sur mobile. Vérifier la version d'Open PRO fait bien ça (sinon patcher).
- **Chat Sophie** : le composant `ContactChat` actuel peut être gardé tel quel et branché sur le nouveau `<Cta />` via ancre `#contact` ou modal — ne pas le réécrire à ce stade.
- **Vector DB demo button** : ce bouton flottant pollue la landing. À sortir de la home et à déplacer dans une page `/demos/vector-db` dédiée.

---

## 7. Score cible après restructure

| Dimension | Avant | Cible après | Levier principal |
|---|---|---|---|
| Meta / OG / Technique | 2/10 | **9/10** | Phase 1 livre robots, sitemap, favicon SVG, OG statique, metadataBase, JSON-LD |
| Hiérarchie HTML & a11y | 5/10 | **9/10** | Structure stricte h1/h2/h3 + alts corrigés + `prefers-reduced-motion` |
| Copy & voice rules | 3/10 | **8/10** | Pass sentence case + numéros hero + brand un mot |
| Conversion / CTA | 4/10 | **8/10** | Témoignages + CTAs localisés + process visible + benefits chiffrés |
| Perf SEO | 3/10 | **8/10** | Favicon SVG 2 KB au lieu de 974 KB, images Next optimisées, fonts self-hosted |
| Bilingue | 2/10 | **9/10** | Route groups FR/EN + hreflang sitemap + alternates metadata |
| Contenu indexable | 4/10 | **9/10** | 6 URLs indexables au lieu d'1 (home + 4 services + réalisations) |
| **Composite** | **3.3/10** | **8.6/10** | Restructure + audit appliqués ensemble |

---

## 8. Décisions initiales (historique)

À l'origine 6 points ouverts — tous tranchés en §9.

---

## 9. Décisions verrouillées

### 9.1 Stack technique

| Point | Décision | Justification |
|---|---|---|
| Tailwind | **v4** (`@import 'tailwindcss'` + `@theme`) | Ton `tailwind.config.ts` actuel n'a quasi rien (seul `blue-gray: #000E38`), l'upgrade coûte ~0 ligne, et ça évite de transposer les tokens Open PRO dans l'ancienne config. Next 16 et v4 sont compatibles out-of-the-box. |
| Display font | **Geist Sans** (headlines) + **Geist Mono** (code snippets) via `next/font/google` | Open source, Vercel-owned, rendu 95% comparable à Nacelle, zéro risque license, déjà cache-friendly Vercel. |
| Body font | **Inter** (conservée) | Déjà dans le projet via `next/font/google`, pair bien avec Geist. |
| i18n routing | **`app/[locale]/...` + `middleware.ts`** | Route dynamique `[locale]` avec `generateStaticParams({ locale: ['fr', 'en'] })`. Middleware détecte `Accept-Language` et redirige `/` → `/fr` (default) ou `/en`. Donne hreflang correct + canonical + sitemap bilingue. |
| Blog | **MDX intégré** `content/blog/**/*.mdx` rendu via `next-mdx-remote-client` | Ramène le jus SEO sur le domaine principal, cocon sémantique avec les pages services. Migration progressive depuis `ignitionai-note.vercel.app` — pas d'urgence à tout migrer d'un coup, on commence par 3-5 articles clés. |
| Pricing | **Aucun prix public** → remplacé par `<Process />` | Conforme au positionnement conseil/sur-mesure. |

### 9.2 Palette (extraite du code existant + flame identity)

Sources dans le code : `#0a192f`, `#112240`, `#1e293b` (hero bg), `#000E38` (blue-gray footer), `blue-400/500` accents, flame GIF orange/amber.

**Tokens Tailwind v4 proposés** — à mettre dans `app/css/style.css` `@theme {}` :

```css
@theme {
  /* Background scale — navy brand */
  --color-surface-0: #050914;      /* body bg, plus profond qu'Open PRO gray-950 */
  --color-surface-1: #0a192f;      /* card bg, hero bg base */
  --color-surface-2: #112240;      /* elevated card, border base */
  --color-surface-3: #1e293b;      /* hover state */
  --color-border:    #1e293b80;    /* borders translucides */

  /* Flame — accent primary (remplace indigo d'Open PRO) */
  --color-flame-50:  #fff7ed;
  --color-flame-100: #ffedd5;
  --color-flame-200: #fed7aa;
  --color-flame-300: #fdba74;
  --color-flame-400: #fb923c;
  --color-flame-500: #f97316;      /* primary CTA, accent gradients */
  --color-flame-600: #ea580c;
  --color-flame-700: #c2410c;

  /* Amber — accent secondary, complète la flame en gradient */
  --color-amber-400: #fbbf24;      /* CTA gradient end */

  /* Blue — accent tertiaire, hérité du logo actuel */
  --color-ignite-blue-300: #93c5fd;
  --color-ignite-blue-400: #60a5fa;
  --color-ignite-blue-500: #3b82f6;

  /* Text */
  --color-text-primary:  #e5e7eb;  /* gray-200 */
  --color-text-muted:    #94a3b8;  /* slate-400 */
  --color-text-subtle:   #64748b;  /* slate-500 */

  /* Font families */
  --font-sans:    'Inter', sans-serif;
  --font-display: 'Geist', sans-serif;
  --font-mono:    'Geist Mono', monospace;

  /* Type scale — reprise directe d'Open PRO (letter-spacing calibré) */
  --text-xs:  0.8125rem;
  --text-sm:  0.875rem;
  --text-base: 0.9375rem;
  --text-lg:  1.125rem;
  --text-xl:  1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.75rem;
  --text-4xl: 2.5rem;
  --text-5xl: 3.5rem;
  --text-6xl: 4rem;
  --text-7xl: 4.5rem;

  /* Animations */
  --animate-gradient: gradient 6s linear infinite;
  --animate-shine:    shine 5s ease-in-out 500ms infinite;
  --animate-flame-pulse: flame-pulse 3s ease-in-out infinite;
}
```

### 9.3 Règles d'usage accent

- **CTA primary** : `bg-linear-to-t from-flame-600 to-flame-500` (équivalent de l'indigo d'Open PRO).
- **Text gradient animé h1/h2** : `bg-[linear-gradient(to_right,var(--color-text-primary),var(--color-flame-200),var(--color-text-primary),var(--color-amber-400),var(--color-text-primary))]` avec `animate-gradient`.
- **Eyebrows/labels** : `from-flame-500 to-flame-200 bg-clip-text`.
- **Blue** : réservé aux liens info, au logo IgnitionAI (le mot) et aux icônes service RAG (pour distinguer les 4 services).
- **Hover spotlight cards** : `before:bg-flame-500/80` (remplace l'indigo d'Open PRO).

### 9.4 i18n routing détaillé

```
app/
├── [locale]/                     # 'fr' | 'en'
│   ├── layout.tsx                # receives { params: { locale } }, sets <html lang>
│   ├── page.tsx                  # home
│   ├── services/
│   │   ├── [slug]/page.tsx       # dynamic: rag, agents-conversationnels, llm, agents-autonomes
│   │   └── page.tsx              # index /services (optionnel)
│   ├── realisations/page.tsx
│   ├── a-propos/page.tsx
│   ├── contact/page.tsx
│   └── blog/
│       ├── page.tsx              # index blog
│       └── [slug]/page.tsx       # MDX post
├── layout.tsx                    # root (sans <html>, déplacé dans [locale])
├── middleware.ts                 # Accept-Language → redirect
├── robots.ts
└── sitemap.ts                    # entries ×2 par route (fr/en)
```

**middleware.ts squelette** :
```ts
import { NextResponse, type NextRequest } from 'next/server';
const locales = ['fr', 'en'] as const;
const defaultLocale = 'fr';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (locales.some(l => pathname.startsWith(`/${l}`))) return;
  const accept = req.headers.get('accept-language') ?? '';
  const locale = accept.toLowerCase().startsWith('en') ? 'en' : defaultLocale;
  return NextResponse.redirect(new URL(`/${locale}${pathname}`, req.url));
}
export const config = { matcher: ['/((?!api|_next|.*\\..*).*)'] };
```

**sitemap bilingue** :
```ts
const routes = ['', '/services/rag', '/services/agents-conversationnels', '/services/llm', '/services/agents-autonomes', '/realisations', '/a-propos', '/contact', '/blog'];
// Pour chaque route × chaque locale → 1 entrée avec alternates.languages
```

### 9.5 Blog MDX — structure

```
content/
└── blog/
    ├── fr/
    │   ├── rag-entreprise-guide-complet.mdx
    │   ├── rgpd-llm-guide.mdx
    │   └── agents-conversationnels-tier1.mdx
    └── en/
        └── …traductions…
```

Frontmatter type :
```yaml
---
title: "RAG entreprise : guide complet pour débuter"
description: "…"
date: 2026-04-15
author: "Salim Laimeche"
locale: fr
canonical: /blog/rag-entreprise-guide-complet
tags: [rag, llm, enterprise]
cover: /blog/rag-hero.jpg
---
```

Article indexé = URL indexable = long-tail keyword IA FR. 3 articles bien écrits > 30 articles thin content.

### 9.6 Green light

Toutes les décisions nécessaires sont prises. Je peux démarrer la **Phase 1** (§5) :
1. Upgrade Tailwind v3.4 → v4 + nouveau `app/css/style.css` avec le `@theme` §9.2.
2. Install Geist via `next/font/google`.
3. Création `components/ui/{header,footer,mobile-menu,logo}.tsx` + `page-illustration.tsx` + `spotlight.tsx`.
4. Route group `app/[locale]/layout.tsx` + root `app/layout.tsx` (metadataBase + JSON-LD Organization).
5. `middleware.ts` + `robots.ts` + `sitemap.ts`.
6. `public/favicon.svg` + `public/icon.png` 512² + `public/og-image.png` 1200×630 (à générer — flamme SVG + "IgnitionAI — Agence IA sur mesure").

Livrable fin de Phase 1 : squelette navigable vide mais SEO-propre (robots + sitemap OK, hreflang OK, favicon léger, Lighthouse SEO ≥ 90 sur la coquille).

Prêt à lancer quand tu donnes le top.
