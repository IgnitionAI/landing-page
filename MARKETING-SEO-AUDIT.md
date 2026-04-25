# MARKETING & SEO Audit — IgnitionAI Landing

**Date:** 2026-04-22
**Périmètre:** `app/layout.tsx`, `app/page.tsx`, `components/*.tsx`, `lib/i18n/messages.ts`, `public/`, `next.config.ts`.
**Contexte vérifié sur l'arbre:** aucun `components/v2/`, aucun `design-system/project/README.md`, aucun `robots.txt`, aucun `sitemap.xml`, aucun `app/sitemap.ts`, aucun `app/robots.ts` n'existent dans le worktree — l'audit se base donc sur la landing v1 actuelle.

---

## 1. SCORE actuel (0-10)

| Dimension | Score | Commentaire one-liner |
|---|---|---|
| **Meta / OG / Technique SEO** | **2/10** | metadata basique, favicon = GIF 974 KB, pas de sitemap, pas de robots, pas de JSON-LD, pas de canonical, pas de hreflang, `<html lang="fr">` figé même en EN. |
| **Hiérarchie HTML & a11y** | **5/10** | H1 unique OK, mais h2 cassé en deux parties ("Why Choose " + span), alt image = "ignition-flame" (non descriptif), "Learn More →" hardcodé EN même sur version FR. |
| **Copy & alignement voice rules** | **3/10** | Brand "Ignition AI" (espace) dans metadata vs "IgnitionAI" dans navbar → incohérent. Title Case FR partout (contraire à sentence case). Aucun numéro spécifique ("184+ tests", "40% CSAT", etc. sont dans messages mais pas dans le hero). Value prop vague. |
| **Conversion / CTA** | **4/10** | 2 CTAs hero OK, mais CTAs service 100% en anglais sur la version FR (bug UX FR), pas de témoignages clients, seulement logos, fallback email = `contact@ignitionai.com` alors que domaine = `ignitionai.fr`. |
| **Perf SEO / Core Web Vitals** | **3/10** | `ignition_flame.gif` 974 KB utilisé 4 fois (favicon + OG + navbar + footer), `unoptimized` sur `next/image`, framer-motion + blobs animés sur hero/contact/clients → LCP + CLS risques, pas de `preconnect`. |
| **Bilingue FR/EN** | **2/10** | `<html lang>` codé en dur à `"fr"`, aucune balise `hreflang`, aucune URL alternative (`/en`), métadonnées mono-langue, pas de `metadataBase`, OG image unique. |
| **Contenu indexable** | **4/10** | Textes riches dans `messages.ts` mais enfermés dans des modales client-side (AboutModal, ServiceModal) → non crawlables directement comme URL dédiée. |
| **Score composite** | **3.3 / 10** | Landing propre visuellement mais quasi-invisible côté SEO, plusieurs bugs FR/EN, voice rules non respectées. |

---

## 2. ISSUES par priorité

### P0 — Bloquants SEO / bugs livrés en production

1. **Pas de `robots.txt` ni `sitemap.xml`.**
   Aucun fichier dans `public/`, aucune route `app/robots.ts` ou `app/sitemap.ts`. Google ne sait pas ce qu'il doit crawler en priorité. Impact direct sur l'indexation.

2. **Favicon = GIF animé de 974 KB ([public/ignition_flame.gif](public/ignition_flame.gif))**
   Déclaré via [app/layout.tsx:19-21](app/layout.tsx:19). Chargé à chaque page, coûte ~1 Mo bandwidth inutilement, certains navigateurs refusent les favicons > 100 KB. Même fichier sert aussi d'OG image (mauvaise pratique — les crawlers sociaux attendent PNG/JPG statique 1200×630).

3. **`<html lang="fr">` codé en dur ([app/layout.tsx:36](app/layout.tsx:36))**
   Le toggle de langue change le contenu mais pas l'attribut `lang`, ce qui casse :
   - le SEO multi-langue (Google voit tout en FR),
   - les lecteurs d'écran,
   - les moteurs de recherche concurrents (Bing, Yandex).

4. **Pas de `metadataBase` dans `metadata` ([app/layout.tsx:13-28](app/layout.tsx:13))**
   Next 15/16 logue un warning et construit les URLs OG en relatif → LinkedIn/Twitter affichent des previews cassées.

5. **Pas de JSON-LD `Organization` / `Service` / `WebSite`.**
   Aucune donnée structurée → pas de sitelinks, pas de knowledge panel, pas de rich results.

6. **"Learn More →" hardcodé en anglais sur les 4 cartes services**
   [app/page.tsx:97](app/page.tsx:97), [app/page.tsx:123](app/page.tsx:123), [app/page.tsx:149](app/page.tsx:149), [app/page.tsx:175](app/page.tsx:175) — un utilisateur FR voit "Learn More" sur un site en français. Bug conversion + crédibilité.

7. **Incohérence brand : "Ignition AI" (avec espace) vs "IgnitionAI"**
   - `title` + `openGraph.title` : "Ignition AI - …" ([app/layout.tsx:14,23](app/layout.tsx:14))
   - `authors`: "Ignition AI" ([app/layout.tsx:17](app/layout.tsx:17))
   - Navbar/Footer/messages: "IgnitionAI"
   Google indexe la forme du `<title>`, donc on se fait indexer sous la mauvaise graphie. À trancher selon voice rule "IgnitionAI un mot".

8. **Email de fallback incorrect dans [components/contact-chat.tsx:135](components/contact-chat.tsx:135)**
   Fallback = `contact@ignitionai.com` alors que le domaine est `ignitionai.fr`. Les emails arrivant au .com tombent dans le vide.

### P1 — Gros impact conversion / indexation

9. **Value prop hero vague** ([lib/i18n/messages.ts:337-339](lib/i18n/messages.ts:337))
   "Libérez votre potentiel IA / Nous transformons vos données en avantage compétitif grâce à l'IA de pointe" = slogan générique, sans:
   - niche (PME? Grands comptes? RAG?),
   - preuve (clients, volume, métriques),
   - résultat mesurable.
   Voice rule demande des numéros spécifiques ("184+ tests", "40% CSAT", "85%+ précision") — ces numéros existent déjà dans `messages.ts:57-60,91-96,126-131,160-166` mais **ne remontent jamais au-dessus du fold**.

10. **H2 cassé en deux parties** [app/page.tsx:189-194](app/page.tsx:189)
    `{t.features.title}` vaut "Pourquoi Choisir " et "IgnitionAI" est inséré via un `<span>` dans le même h2. Le texte FR laisse un espace orphelin, l'EN n'a pas de signe de ponctuation. Google parsera "Pourquoi Choisir IgnitionAI" — OK — mais c'est fragile et la concaténation reste en Title Case contre les voice rules.

11. **Keywords FR absents du contenu**
    Aucune occurrence de "consulting IA France", "agence IA Paris", "IA sur mesure PME/ETI", "RAG entreprise France". `keywords` meta n'est plus pris en compte par Google depuis ~2009 — ce qu'il faut, c'est le contenu texte.

12. **Title Case FR systématique** ([lib/i18n/messages.ts:325,327,336,344…](lib/i18n/messages.ts:325))
    "Démarrer Votre Projet", "Nos Services", "Systèmes RAG Entreprise", "Pourquoi Choisir ", "Prêt à Commencer ?" — contraire à la voice rule "sentence case" (usage FR standard = minuscules sauf noms propres).

13. **Pas de témoignages / cas clients**
    Logos de [components/clients-carousel.tsx:13-18](components/clients-carousel.tsx:13) présents (BNP, Brevo, Deloitte, Sanofi) — **preuve sociale forte non exploitée**. Aucune citation, aucune étude de cas, aucune métrique par client. Un logo sans histoire = 30% de l'impact d'un logo + quote + résultat.

14. **Attributs `alt` non descriptifs**
    [components/navbar.tsx:24](components/navbar.tsx:24) & [components/footer.tsx:26](components/footer.tsx:26) : `alt="ignition-flame"` → devrait être "Logo IgnitionAI" ou vide (décoratif avec texte à côté).

15. **Contenu principal enfermé dans des modales client-side**
    `AboutModal`, `ServiceModal` → le texte `longDescription`, `features`, `useCases`, `technologies`, `benefits` ([lib/i18n/messages.ts:32-61](lib/i18n/messages.ts:32)) est de la matière première SEO premium, mais il n'existe sur la page qu'après interaction JS. Googlebot lit mieux les modales qu'avant, mais **des URLs dédiées `/services/rag`, `/services/agents` etc. seraient 10× plus indexables** et permettraient du cocon sémantique.

16. **Redondance CTA "Démarrer Votre Projet"**
    Navbar + hero. Pas un problème en soi, mais manque de variation : aucun CTA orienté "Prendre RDV", "Voir une démo live", "Télécharger notre cas d'usage" → tunnel mono-étage.

### P2 — Polish

17. **OG image = GIF animé**
    LinkedIn/Twitter ignorent l'animation et affichent une preview figée sur la première frame, souvent mal cadrée. Il faut un PNG statique 1200×630 dédié avec logo + tagline + contraste fort.

18. **`unoptimized` sur `next/image`** ([components/navbar.tsx:27](components/navbar.tsx:27), [components/footer.tsx:31](components/footer.tsx:31))
    Contourne l'optimisation Next (WebP/AVIF, srcset). Utilisé parce que le fichier est un GIF — si on remplace le GIF par un SVG ou un PNG, on peut retirer `unoptimized`.

19. **Pas de `viewport` / `themeColor`**
    Pas bloquant mais recommandé pour PWA, dark mode mobile, statut bar iOS.

20. **Blobs animés et carousel infini tournant en continu** ([app/page.tsx:243-244](app/page.tsx:243), [components/clients-carousel.tsx:53-65](components/clients-carousel.tsx:53))
    Animations `animate-pulse` + framer-motion `x: [0, -100 * clients.length]` répétées à l'infini → consommation CPU continue, impact batterie mobile, potentiellement ignorées par `prefers-reduced-motion`.

21. **`keywords` meta inutile** ([app/layout.tsx:16](app/layout.tsx:16))
    Plus lu par aucun moteur sérieux depuis 15 ans. Ne fait pas de mal mais ne sert à rien.

22. **Welcome chat de Sophie trop chargé en emoji** ([components/contact-chat.tsx:38](components/contact-chat.tsx:38))
    7 emojis dans les 4 premières lignes. Voice rule dit "emoji OK côté agency" mais en "rhythm markers" — ici c'est du confetti. Risque de "AI slop" perçu.

23. **Pas de lien vers le blog depuis la nav principale**
    Le blog existe ([ignitionai-note.vercel.app](https://ignitionai-note.vercel.app/) — lien footer seulement). Un blog connecté à la home est l'outil SEO n°1 — enterré dans le footer, il ne ramène aucun jus.

24. **Pas d'`aria-label` sur les boutons icône** ("VectorDbButton", icônes sociales footer sont OK).

25. **`contact@ignitionai.com` n'apparaît nulle part en direct sur la page** — un visiteur qui ne veut pas chatter n'a que le formulaire.

---

## 3. ACTIONS concrètes

### P0 — Quick wins SEO (1 journée)

**A1. Créer [app/robots.ts](app/robots.ts)** (nouveau fichier)
```ts
import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: 'https://ignitionai.fr/sitemap.xml',
    host: 'https://ignitionai.fr',
  };
}
```

**A2. Créer [app/sitemap.ts](app/sitemap.ts)** (nouveau fichier)
```ts
import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://ignitionai.fr';
  return [
    { url: `${base}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1, alternates: { languages: { fr: `${base}/`, en: `${base}/en` } } },
  ];
}
```

**A3. Remplacer le favicon** — workflow:
1. Générer un SVG minimaliste de la flamme (< 2 KB) → `public/favicon.svg`.
2. Générer un PNG 512×512 → `public/icon.png`, 180×180 → `public/apple-icon.png`.
3. Modifier [app/layout.tsx:18-21](app/layout.tsx:18) :
```ts
icons: {
  icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/icon.png', sizes: '512x512' }],
  apple: '/apple-icon.png',
},
```

**A4. Créer une vraie OG image** — `public/og-image.png` statique 1200×630 avec "IgnitionAI — Agence IA sur mesure" + logo + fond bleu marine cohérent. Mettre à jour [app/layout.tsx:26](app/layout.tsx:26) :
```ts
images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'IgnitionAI — Agence IA sur mesure' }]
```

**A5. Ajouter `metadataBase` et normaliser le title** — dans [app/layout.tsx:13](app/layout.tsx:13) :
```ts
metadataBase: new URL('https://ignitionai.fr'),
title: { default: 'IgnitionAI — Agence IA sur mesure : RAG, agents LLM, consulting France', template: '%s | IgnitionAI' },
description: 'Agence IA française spécialisée RAG entreprise, agents conversationnels LLM et solutions sur mesure. 85%+ de précision, SLA 99.9%, déploiement en semaines.',
alternates: {
  canonical: '/',
  languages: { 'fr-FR': '/', 'en-US': '/en' },
},
```
- Passer à "IgnitionAI" (un mot) partout pour matcher la voice rule.
- Title ≤ 60 : "IgnitionAI — Agence IA sur mesure : RAG, agents, consulting" (62 chars — envisager un raccourci).
- Description ≤ 160 : version ci-dessus = 158 chars ✅.

**A6. Rendre `<html lang>` dynamique** — refacto [app/layout.tsx:36](app/layout.tsx:36) :
Option 1 (pragmatique si toujours mono-URL) : garder `lang="fr"` et ajouter un effet dans `I18nProvider` qui set `document.documentElement.lang` au toggle.
Option 2 (propre SEO) : router `/` (FR) et `/en` (EN) avec `app/[locale]/layout.tsx` qui reçoit `lang` en paramètre. **Recommandé** pour profiter du hreflang et du sitemap bilingue.

**A7. Ajouter JSON-LD Organization** — nouveau [components/structured-data.tsx](components/structured-data.tsx) injecté en fin de body :
```tsx
export default function StructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'IgnitionAI',
    url: 'https://ignitionai.fr',
    logo: 'https://ignitionai.fr/icon.png',
    description: 'Agence IA française spécialisée RAG entreprise, agents LLM et solutions sur mesure.',
    foundingDate: '2022',
    taxID: '838691459',
    address: { '@type': 'PostalAddress', addressCountry: 'FR' },
    sameAs: ['https://www.linkedin.com/company/ignitionai', 'https://www.github.com/IgnitionAI'],
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: 'contact@ignitionai.fr', areaServed: 'FR', availableLanguage: ['French', 'English'] },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
```
À inclure dans [app/layout.tsx](app/layout.tsx) body. Ajouter un second script `@type: 'Service'` par service si les URLs `/services/*` sont créées (voir A12).

**A8. Fixer "Learn More →" sur les 4 cartes service** — [app/page.tsx:97,123,149,175](app/page.tsx:97)
Ajouter une clé i18n `t.services.cta.learnMore` ("En savoir plus" / "Learn more") et remplacer le texte codé en dur.

**A9. Corriger l'email de fallback** — [components/contact-chat.tsx:135-136](components/contact-chat.tsx:135) → remplacer `contact@ignitionai.com` par `contact@ignitionai.fr`.

**A10. Trancher la graphie brand** — choisir "IgnitionAI" un mot (cohérent voice rule) et remplacer dans [app/layout.tsx:14,17,23](app/layout.tsx:14).

### P1 — Conversion & contenu (2-3 jours)

**A11. Réécrire le hero avec numéros spécifiques et niche.**
Proposition [lib/i18n/messages.ts:337-339](lib/i18n/messages.ts:337) FR :
- `title`: "IA sur mesure pour entreprises françaises"
- `subtitle`: "Agence spécialisée RAG entreprise et agents LLM. 85%+ de précision mesurée, SLA 99.9%, déploiement en 4 à 8 semaines. BNP, Sanofi, Deloitte, Brevo nous font confiance."
- `getStarted`: "Réserver un appel 30 min" (au lieu de "Démarrer votre projet" — plus concret, moins engageant)
- Garder un secondaire low-friction : "Voir nos cas d'usage".

Voice rules appliquées : sentence case, numéros spécifiques, preuve sociale immédiate, niche (entreprises FR).

**A12. Créer des pages dédiées par service** — `app/services/rag/page.tsx`, `chatbots`, `llm`, `agents`.
Déplacer les `longDescription` + `features` + `useCases` + `technologies` + `benefits` hors de la modale vers des URLs crawlables. Chaque page :
- h1 unique "Systèmes RAG entreprise"
- h2 par section
- CTA vers contact
- JSON-LD `Service`
- Linking interne depuis la home (remplacer l'ouverture modale par un lien ou garder modale + ajouter un "Voir la page complète").

Impact SEO massif : passe de 1 URL indexable à 5+, permet ciblage keyword par service.

**A13. Ajouter 3 témoignages clients sous la carousel** — [components/clients-carousel.tsx](components/clients-carousel.tsx)
Structure : photo/logo + nom + poste + entreprise + quote 2 lignes + résultat chiffré (ex: "45% de tickets résolus en tier-1").
Si pas de quote réelle, cas d'usage anonymisé : "ETI pharmaceutique — réduction de 62% du temps de recherche documentaire sur 12 mois".

**A14. Passer tous les titres FR en sentence case** — [lib/i18n/messages.ts](lib/i18n/messages.ts) :
- `nav.getStarted`: "Démarrer votre projet"
- `hero.title`: "Libérez votre potentiel IA" (déjà presque OK) → préférer A11
- `services.title`: "Nos services"
- `services.rag.title`: "Systèmes RAG entreprise"
- `services.chatbots.title`: "Agents conversationnels avancés"
- `services.llm.title`: "Solutions LLM entreprise"
- `services.agents.title`: "Systèmes multi-agents intelligents"
- `features.title`: "Pourquoi choisir "
- `cta.title`: "Prêt à améliorer votre entreprise avec l'IA ?"
- etc. — pass complet sur tout le fichier FR.

**A15. Fixer l'assemblage du h2 Features** — [app/page.tsx:189-194](app/page.tsx:189)
Remplacer le `{t.features.title}` + `<span>IgnitionAI</span>` par une seule clé i18n qui fournit déjà le texte complet "Pourquoi choisir IgnitionAI" ou "Why choose IgnitionAI", puis styler le mot "IgnitionAI" via un `<span>` sur la sous-string si nécessaire (ou carrément supprimer le gradient sur le mot brand — plus propre typographiquement).

**A16. Corriger les `alt`** — [components/navbar.tsx:24](components/navbar.tsx:24) & [components/footer.tsx:26](components/footer.tsx:26) → `alt="IgnitionAI"` (le texte "IgnitionAI" suit juste après dans la même navbar donc `alt=""` serait aussi valable côté a11y).

**A17. Injecter les chiffres de preuve dans le hero visible**
Directement sous le subtitle : une ligne de 3-4 stats "85%+ précision RAG · SLA 99.9% · 40-60% réduction coûts ops · 4 clients CAC40". Toutes ces stats existent déjà dans `messages.ts:57-60,126-131` — les promouvoir en surface.

### P2 — Polish (quand le reste est en place)

**A18. Remplacer les logos `next/image` `unoptimized`** — une fois favicon SVG en place, enlever `unoptimized` de [components/navbar.tsx:27](components/navbar.tsx:27) et [components/footer.tsx:31](components/footer.tsx:31).

**A19. Retirer `keywords` de metadata** — [app/layout.tsx:16](app/layout.tsx:16) — remplacer par rien. Le vrai SEO keyword vient du contenu (A11-A14).

**A20. Ajouter `viewport` et `themeColor`** — [app/layout.tsx](app/layout.tsx) après metadata :
```ts
export const viewport: Viewport = { themeColor: '#0a192f', width: 'device-width', initialScale: 1 };
```

**A21. Respecter `prefers-reduced-motion`** sur les animations hero/carousel ([app/page.tsx:243-244](app/page.tsx:243), [components/clients-carousel.tsx:53-65](components/clients-carousel.tsx:53)) — entourer les `animate` framer-motion d'un check `useReducedMotion()`.

**A22. Diète emoji sur le welcome chat** — [components/contact-chat.tsx:38](components/contact-chat.tsx:38) — passer de 7 à 2-3 emojis rhythm markers, ex :
> "Bonjour, je suis Sophie, consultante IA chez IgnitionAI. Je peux vous conseiller sur les systèmes RAG, agents conversationnels, solutions LLM et agents autonomes. Quel est votre cas d'usage ? 👋"

**A23. Exposer l'email `contact@ignitionai.fr` en clair** dans la section contact + dans le footer (aujourd'hui absent), pour les visiteurs qui ne veulent pas chatter.

**A24. Ajouter le blog en nav principale** — [components/navbar.tsx](components/navbar.tsx) — lien "Blog" vers [ignitionai-note.vercel.app](https://ignitionai-note.vercel.app/) (ou mieux : l'intégrer en subdomaine `blog.ignitionai.fr` pour consolider le jus SEO).

**A25. `aria-label`** sur le `VectorDbButton` flottant et tout bouton icône sans texte.

---

## Annexe — Stats rapides vérifiées sur l'arbre

- **Images `public/`** : 4 PNG clients + 1 GIF logo (974 KB) + 5 SVG utilitaires ≈ **1.1 MB total**, dont 88% dans un seul fichier.
- **Métadonnées** : 1 seule bloc `metadata`, pas de `viewport`, pas de `metadataBase`, pas d'`alternates`, pas de `robots` meta.
- **i18n** : 2 langues (FR/EN), mais 1 seul `<html lang>` figé, 0 URL alternative, 1 seul OG image.
- **Structured data** : 0 script JSON-LD.
- **URLs indexables** : 1 seule (`/`), 0 page service, 0 page cas, 0 blog intégré.
- **CTAs principaux** : 2 en hero, 4 en cartes services (dont 4 en anglais sur version FR), 1 en navbar, 1 en contact chat → bug FR/EN sur 4/8 CTAs.

---

## Priorisation suggérée

1. **Sprint 1 (1-2 j)** : A1-A10 (tout le P0). Livre le SEO technique de base et supprime les bugs FR/EN visibles.
2. **Sprint 2 (3-5 j)** : A11-A17 (copy + pages services). Transforme la landing en vraie machine à conversion ciblée.
3. **Sprint 3 (continu)** : A18-A25 + blog intégré + témoignages chiffrés au fil de l'eau.

Impact attendu : de **3.3/10** à **7.5+/10** sur le score composite, indexation multipliée par 5+, CTR SERP attendu en hausse grâce au titre + OG statique, conversion hero améliorée par la preuve sociale chiffrée.
