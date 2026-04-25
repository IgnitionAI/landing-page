# Sophie — checklist d'onboarding

> Sophie est l'assistante commerciale d'IgnitionAI sur ignitionai.fr. Elle vit sur **IgnitionRAG**, qualifie les leads, répond aux questions sourcées sur la knowledge base, et **crée des rendez-vous Google Calendar avec lien Meet** automatiquement via un MCP server Google.
>
> Cette checklist couvre tout : setup dashboard, branchement Google Calendar, déploiement sur le site.

## Documents de cette section

| Fichier | Rôle |
|---|---|
| [`agency-knowledge.md`](./agency-knowledge.md) | Document à uploader dans la collection IgnitionRAG. Source de vérité unique pour tout ce que Sophie peut affirmer. |
| [`sophie-system-prompt.md`](./sophie-system-prompt.md) | System prompt à coller dans le champ Sophie de l'agent IgnitionRAG. |
| [`google-mcp-setup.md`](./google-mcp-setup.md) | 3 options pour brancher le MCP Google Calendar à Sophie (Composio, self-deploy, n8n/Zapier). |
| [`site-wiring-plan.md`](./site-wiring-plan.md) | Wiring via le SDK `@ignitionai/sdk` : nouveau client server-side, route `/api/sophie` SSE, swap de l'URL dans `ContactChat`, archive du backend custom. |

## Checklist d'onboarding (~2 h total)

### Phase 0 — Préparation (déjà faite)
- [x] Compiler `agency-knowledge.md` (fait)
- [x] Drafter le system prompt (fait)
- [x] Documenter les options Google MCP (fait)
- [x] Plan de wiring site (fait)

### Phase 1 — Dashboard IgnitionRAG (~30 min, action toi)

#### 1.1 Créer la collection
1. Va sur https://ignitionrag.com/dashboard → **Collections** → **+ New collection**
2. Nom : `IgnitionAI Agency`
3. Description : `Knowledge base for Sophie, the IgnitionAI sales assistant. Single source of truth for services, pricing, process, FAQs.`
4. Upload : `agency-knowledge.md` (drag & drop)
5. **Chunking strategy** : laisse `markdown` (auto-détecté par les `##` headings)
6. **Retrieval preset** : `BALANCED` (par défaut, parfait pour ce volume)
7. Note l'ID de collection (format UUID).

#### 1.2 Créer l'agent Sophie
1. **Agents** → **+ New agent**
2. Nom : `Sophie — IgnitionAI Sales`
3. Description : `Première interlocutrice des prospects IgnitionAI. Qualifie, répond, prend les RDV.`
4. Linked collection : `IgnitionAI Agency` (celle créée à l'étape 1.1)
5. **Model** : `gpt-5-mini` (BYOK OpenAI) ou `claude-sonnet-4-6` (BYOK Anthropic) — ton choix
6. **System prompt** : copie-colle le contenu de `sophie-system-prompt.md`
7. **Temperature** : `0.5` (assez de variété pour rester naturelle, assez de stabilité pour pas dériver)
8. **Max tokens** : `1500` (laisse de la marge pour les listes de slots Calendar)
9. **Save** → note l'agent ID.

### Phase 2 — Google Calendar MCP (~30 min, action toi)

Cf. [`google-mcp-setup.md`](./google-mcp-setup.md) pour le détail. Recommandation : **Option A · Composio** pour démarrer.

1. Crée un compte Composio + connecte ton Google
2. Récupère l'URL MCP et le bearer token
3. Dashboard IgnitionRAG → agent Sophie → onglet **MCP Tools** → **+ Add MCP server**
4. URL + auth → save
5. Vérifie que les outils `GOOGLECALENDAR_LIST_EVENTS`, `GOOGLECALENDAR_CREATE_EVENT`, `GOOGLECALENDAR_FIND_FREE_SLOTS` apparaissent dans la liste des tools de Sophie

### Phase 3 — Tests d'acceptance (~15 min, action toi)

Dans le dashboard IgnitionRAG, onglet **Test agent**, vérifie :

- [ ] Sophie te répond en FR avec le welcome message attendu
- [ ] Elle cite les 4 services dans le bon ordre
- [ ] Elle refuse de donner un devis chiffré précis (range OK)
- [ ] Elle propose un meeting quand tu dis « je veux discuter »
- [ ] Elle utilise vraiment le tool `find_free_slots` et te ressort des créneaux qui existent dans ton calendrier
- [ ] Elle crée un event quand tu acceptes un slot — vérifier dans Google Calendar
- [ ] L'event a bien le lien Meet auto-généré
- [ ] L'invitation email arrive bien chez le « prospect » (utilise une adresse à toi pour tester)
- [ ] Si tu dis « je veux parler à un humain », elle escalade sans débattre

### Phase 4 — Wiring site via le SDK (~30 min, action moi dès que tu m'as donné l'agent ID)

Cf. [`site-wiring-plan.md`](./site-wiring-plan.md). On utilise le **SDK `@ignitionai/sdk`** côté serveur — pas le widget. Tu gardes ton UI tokenisée, on remplace juste le backend agent custom.

1. Tu me passes l'agent ID Sophie + l'API key IgnitionRAG (via env, pas en clair dans le chat)
2. `pnpm add @ignitionai/sdk`
3. Je crée `lib/ignitionrag.ts` (client SDK partagé, server-only)
4. Je crée `app/api/sophie/route.ts` (proxy SSE qui appelle Sophie via le SDK + persiste le lead Azure)
5. Je swap l'URL dans `components/contact-chat.tsx` (`/api/chat` → `/api/sophie`)
6. J'archive l'ancien backend custom (`ai/agent/`, `ai/rag/`, `ai/prompts/`, `app/api/chat/`) dans `_archive/legacy-chat-agent/`
7. Build + smoke test
8. Tu valides en local sur http://localhost:3000/fr/contact

### Phase 5 — Production (~15 min, action toi + moi)

- [ ] Tu copies les env vars (`IGNITIONRAG_API_KEY`, `IGNITIONRAG_SOPHIE_AGENT_ID`, plus les Google MCP vars) dans Vercel — **pas de prefix `NEXT_PUBLIC_`** côté Sophie, tout reste server-side
- [ ] Tu push la branche
- [ ] Vérification que Sophie répond bien sur https://ignitionai.fr/fr/contact
- [ ] Premier RDV de test bookable (avec une de tes adresses email perso)
- [ ] Monitoring : dashboard IgnitionRAG → conversations + Azure Tables `leads` côté toi

## Coûts estimés mensuels

| Item | Coût |
|---|---|
| IgnitionRAG plan **Pro** (collections + agent + workflows) | 99 €/mois |
| Composio Google MCP (faible volume Sophie) | ~5-15 $/mois |
| OpenAI BYOK (gpt-5-mini, ~50 conversations/mois) | ~5-10 $/mois |
| **Total mensuel estimé** | **~120 €/mois** |

À comparer au coût d'un SDR humain (3 500 €+/mois pour quelqu'un qui qualifie les leads et prend les RDV). Sophie est une excellente complémentaire 24/7, jamais un remplacement complet.

## Roadmap post-launch

- [ ] **Évaluer la collection** avec `evaluate_collection` (synthetic golden set, MCP) après 2 semaines pour mesurer la qualité de retrieval
- [ ] **Ajuster le system prompt** selon les conversations observées (sections trop verbeuses, missed escalations)
- [ ] **Enrichir la knowledge base** avec les nouvelles FAQ qui émergent des sessions
- [ ] **Brancher Slack** via un second MCP : Sophie poste un résumé de chaque lead dans #leads-ignitionai
- [ ] **A/B test** sur le welcome message (4 services tout d'un coup vs question ouverte d'abord)
