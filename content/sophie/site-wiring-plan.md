# Wiring Sophie sur ignitionai.fr — via le SDK `@ignitionai/sdk`

> Décision actée : on utilise le **SDK officiel** côté serveur, pas le widget embed. Tu gardes la totalité du contrôle UI (le composant `<ContactChat />` actuel reste, déjà tokenisé sur le design system), tu remplaces juste le backend agent custom par un appel SDK.

---

## Architecture cible

```
[Browser]                     [Next.js server]                [IgnitionRAG]
   ContactChat.tsx   ───────▶  /api/sophie/route.ts  ───────▶  Sophie agent
   (UI tokenisé)               (SSE proxy + lead              (knowledge +
                                persistence)                    Google MCP)
                                       │
                                       └─▶ Azure Tables
                                          (lead persistence)
```

**Flux** :
1. Le visiteur tape un message dans `ContactChat` (UI inchangée)
2. Le composant fait un POST sur `/api/sophie` (SSE)
3. Le route handler appelle `@ignitionai/sdk` côté serveur, streame la réponse à la volée
4. En parallèle, le route handler enregistre le lead dans Azure Tables (BYOK on garde)
5. Quand Sophie utilise son tool Google Calendar (côté IgnitionRAG), le user voit la confirmation arriver dans le chat

## Étape 1 — Installation

```bash
pnpm add @ignitionai/sdk
```

## Étape 2 — Variables d'environnement

```bash
# .env.local (worktree) + .env.production (Vercel)
IGNITIONRAG_API_KEY=ign_xxxxxxxx          # côté serveur, jamais exposé au browser
IGNITIONRAG_SOPHIE_AGENT_ID=<uuid>        # depuis dashboard après création de Sophie
```

⚠️ **Pas de prefix `NEXT_PUBLIC_`** sur ces variables — elles doivent rester côté serveur.

## Étape 3 — Client SDK partagé

Crée `lib/ignitionrag.ts` :

```ts
// lib/ignitionrag.ts
import { IgnitionAI } from "@ignitionai/sdk";

if (!process.env.IGNITIONRAG_API_KEY) {
  throw new Error("Missing IGNITIONRAG_API_KEY in env");
}

/**
 * Single-instance IgnitionRAG client. Server-side only — never import
 * this module from a Client Component.
 */
export const ignitionrag = new IgnitionAI({
  apiKey: process.env.IGNITIONRAG_API_KEY,
});

export const SOPHIE_AGENT_ID = process.env.IGNITIONRAG_SOPHIE_AGENT_ID!;
```

## Étape 4 — Route `/api/sophie`

Remplace l'ancienne `/api/chat` (ou crée en parallèle pour cohabiter le temps de migrer). Streaming SSE au format que `ContactChat` consomme déjà (events `start`, `thinking`, `complete`, `error`).

```ts
// app/api/sophie/route.ts
import { NextRequest } from "next/server";
import { ignitionrag, SOPHIE_AGENT_ID } from "@/lib/ignitionrag";
import { leadService } from "@/service/lead.service";

export const runtime = "nodejs"; // SDK uses node fetch, not edge

interface SophieRequest {
  message: string;
  threadId: string;
  locale?: "fr" | "en";
  conversationHistory?: Array<{ role: "user" | "assistant"; content: string }>;
}

export async function POST(request: NextRequest) {
  const body: SophieRequest = await request.json();
  const { message, threadId, locale = "fr", conversationHistory = [] } = body;

  if (!message?.trim()) {
    return new Response(
      JSON.stringify({ error: "Message is required" }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    );
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: string, data: unknown) => {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ type: event, data })}\n\n`),
        );
      };

      try {
        send("start", { threadId });

        // Call Sophie via SDK. The 4 modes are:
        //   - chat.send       : single-shot blocking call
        //   - chat.stream     : SSE streaming (preferred for UX)
        //   - agent.chat      : agent-mode with tools (Google Calendar)
        //   - agent.stream    : same as agent.chat but streamed
        // Sophie has Google MCP attached, so we use agent.stream.
        const stream = await ignitionrag.agent.stream({
          agentId: SOPHIE_AGENT_ID,
          message,
          conversationHistory,
        });

        let fullResponse = "";
        for await (const chunk of stream) {
          // Forward the chunk content. Adapt this depending on the SDK's
          // actual event shape — placeholder until the package is added.
          if (chunk.type === "text") {
            fullResponse += chunk.delta;
            send("thinking", { content: fullResponse });
          } else if (chunk.type === "tool_call") {
            // Google Calendar tool invoked — surface the action to the UI
            send("tool_call", {
              tool: chunk.tool,
              args: chunk.args,
            });
          }
        }

        send("complete", { response: fullResponse });

        // Persist a minimal lead trace in Azure Tables (BYOK on garde)
        // — the agent already tracks the conversation server-side, but we
        // keep our own lead row for the SDR pipeline.
        await leadService.upsertLead(threadId, {
          source: "website-chat",
          locale,
          // The IgnitionRAG agent doesn't return BANT — the system prompt
          // structures the conversation, but BANT extraction stays a
          // Phase 2 enhancement (cf. roadmap below).
        });
      } catch (err) {
        console.error("[sophie] Stream error:", err);
        send("error", {
          error: err instanceof Error ? err.message : "Unknown error",
        });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
```

⚠️ **Note** : la forme exacte de `ignitionrag.agent.stream(...)` dépend de la signature finale du SDK `@ignitionai/sdk`. Le code ci-dessus est un squelette à ajuster une fois le package installé. Si la version actuelle n'expose que `chat.send` synchrone, on tombe back sur la modale single-shot et on perd le streaming token-par-token (UX dégradée mais fonctionnel).

## Étape 5 — Update `ContactChat`

Le composant existant POST déjà sur `/api/chat`. Il suffit de switcher l'URL.

```tsx
// components/contact-chat.tsx — line ~60
const response = await fetch("/api/sophie", {  // était "/api/chat"
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    message: messageToSend,
    threadId,
    locale,
    conversationHistory: messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  }),
});
```

Garde le reste du composant tel quel — l'event format SSE (`start` / `thinking` / `complete` / `error`) reste identique.

## Étape 6 — Ce qui peut bouger / partir

### À garder
- **`components/contact-chat.tsx`** — le composant UI qui affiche la conversation, déjà tokenisé.
- **`components/query-suggestions.tsx`** — si on veut continuer à afficher les suggestions de questions IgnitionRAG renvoyées (à brancher si l'agent les expose dans le stream).
- **`service/lead.service.ts`** — persistance Azure Tables, on garde pour le pipeline SDR.
- **`service/telegram.service.ts`** — Sophie aura son propre `notify_salim` côté MCP, mais on garde le service côté serveur Next pour les leads issus du formulaire et autres canaux.

### À archiver (move to `_archive/legacy-chat-agent/`)
On garde 1 mois en cas de retour arrière, puis on supprime :

- **`ai/agent/agent.ts`** — l'agent LangGraph custom complet
- **`ai/context/context-manager.ts`** — gestion de contexte custom
- **`ai/rag/`** — RAG service custom (TFJS, embeddings locaux)
- **`ai/prompts/system-prompts.ts`** — les prompts français/anglais customs
- **`ai/tools/sdr-tools.ts`** — les tools custom de l'agent
- **`ai/mcp/mcp.ts`** — l'intégration MCP côté serveur (remplacée par celle d'IgnitionRAG)
- **`service/lead-scoring.service.ts`** — scoring BANT (à recoder en Phase 2 si besoin de scoring local au-delà de ce qu'IgnitionRAG fait)
- **`app/api/chat/`** — l'ancienne route, devient `/api/chat-legacy/` durant la transition
- Les imports de `@tensorflow/tfjs*` dans `package.json` (gros bundle qu'on libère)

### Cleanup post-archive (Phase 3, ~1 mois après prod)
- `pnpm remove @tensorflow/tfjs @tensorflow/tfjs-node @tensorflow/tfjs-backend-{cpu,webgl,webgpu} @tensorflow-models/universal-sentence-encoder` — gros boost bundle size
- `pnpm remove langchain @langchain/core @langchain/langgraph @langchain/openai @langchain/mcp-adapters` si plus rien ne les utilise
- `pnpm remove openai` si Sophie est entièrement côté IgnitionRAG (BYOK passe par eux)

## Streaming UX — détails

Le SDK `@ignitionai/sdk` doit exposer un mode streaming. Si oui, l'UX reste token-par-token comme aujourd'hui. Si non (ou si la première version ne l'a pas) :

**Plan B sans streaming** : on enchaîne :
1. Affiche un loader pulsant « Sophie réfléchit… »
2. Appel `chat.send` synchrone (~3-5 s pour gpt-5-mini)
3. Affiche la réponse complète d'un coup avec une animation `fade-in-up`

C'est moins immersif que le streaming, mais ça reste très acceptable pour ce volume.

## Phase 2 — Roadmap post-launch

Une fois Sophie en prod, dans l'ordre :

1. **Récupérer les BANT côté agent** : ajouter un node `llm.structured` dans un workflow IgnitionRAG qui extrait les champs BANT de la conversation et les renvoie à `/api/sophie` via webhook → enrichit le lead en Azure Tables.
2. **Brancher Slack** via un second MCP server attaché à Sophie : `notify_slack` qui poste un résumé de chaque lead chaud dans `#leads-ignitionai`.
3. **Évaluer la collection** avec `evaluate_collection` (synthetic golden set, MCP) après 2 semaines pour mesurer la qualité de retrieval.
4. **A/B tester** le system prompt — par exemple welcome avec / sans liste des 4 services, et mesurer le taux de booking.
5. **Front-end polish** : ajouter une animation "Sophie a créé un RDV pour le X à Y" comme bulle système distincte des bulles assistant.

## Variables d'env récap

```bash
# .env.local (worktree)
IGNITIONRAG_API_KEY=ign_xxxxxxxx
IGNITIONRAG_SOPHIE_AGENT_ID=<uuid>

# Côté Google (selon option choisie dans google-mcp-setup.md)
COMPOSIO_API_KEY=...                     # si Option A
GOOGLE_OAUTH_REFRESH_TOKEN=...           # si Option B

# Existant — on garde
AZURE_STORAGE_CONNECTION_STRING=...
TELEGRAM_BOT_TOKEN=...                   # pour les notifs côté serveur Next
```

## Action items pour démarrer

- [ ] Tu valides le **modèle Sophie** (`gpt-5-mini` cohérent avec tes autres agents, ou `claude-sonnet-4-6` plus nuancé) et l'**option Google MCP** (Composio recommandé pour le démarrage)
- [ ] Tu fais les Phases 1-3 du `README.md` (créer collection, agent, attacher MCP, tests)
- [ ] Tu me passes l'**agentId Sophie**
- [ ] Je crée `lib/ignitionrag.ts` + `app/api/sophie/route.ts` + update `contact-chat.tsx` selon le squelette ci-dessus
- [ ] On déploie sur Vercel avec les nouvelles env vars
