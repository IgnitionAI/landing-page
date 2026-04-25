# Google Calendar MCP — 3 options pour Sophie

> Sophie a besoin de 2 capabilities Google : (1) lire les disponibilités de Salim, (2) créer un événement Calendar avec lien Meet automatique. Trois voies pour y arriver. Recommandation en bas.

---

## Option A — Composio Google Calendar MCP (hosted, recommandé)

**Composio** est un agrégateur de MCP servers déjà déployés. Ils maintiennent un connecteur Google Calendar prêt à l'emploi avec OAuth managé.

**Setup** :
1. Crée un compte sur https://composio.dev
2. Connecte ton Google account (OAuth, scopes Calendar + Meet)
3. Récupère l'URL MCP HTTP du connecteur (format `https://mcp.composio.dev/google_calendar/...`)
4. Dans IgnitionRAG dashboard → agent Sophie → onglet **MCP Tools** → ajoute le serveur avec l'URL + bearer token Composio
5. Sophie verra automatiquement les outils `list_events`, `create_event`, `find_free_slots`

**Avantages** :
- ✅ Aucune infra à maintenir
- ✅ OAuth Google géré par Composio (refresh tokens, expirations, etc.)
- ✅ Logs centralisés

**Inconvénients** :
- 💰 Plan payant au-delà d'un volume gratuit (~quelques $/mois pour le volume Sophie)
- 🔐 Les requêtes passent par les serveurs Composio (à valider DPO si data sensible)

**Outils exposés** :
- `GOOGLECALENDAR_LIST_EVENTS` — lecture des events
- `GOOGLECALENDAR_CREATE_EVENT` — création avec champ `conferenceData` pour Meet auto
- `GOOGLECALENDAR_FIND_FREE_SLOTS` — créneaux libres dans une plage

---

## Option B — Self-deploy un MCP Google Calendar (Vercel / Cloudflare Worker)

Si tu veux 100% du contrôle (pas de tiers entre IgnitionRAG et Google), tu déploies un mini-server MCP toi-même.

**Setup** :
1. Crée un projet Google Cloud → active Google Calendar API
2. Crée un service account JSON OU configure OAuth2 (Sophie agit au nom de Salim)
3. Forke un repo MCP starter Google Calendar (plusieurs sont publics : `github.com/modelcontextprotocol/servers/tree/main/src/google-calendar` est l'officiel SDK Python ; pour Node il y a `@gongrzhe/server-gmail-autoauth-mcp` etc.)
4. Adapte le stub à ton use case (idéalement n'expose que `list_free_slots` et `create_event_with_meet`)
5. Déploie sur Vercel / Cloudflare Workers / Render — endpoint HTTPS public
6. Ajoute l'URL + bearer token dans IgnitionRAG agent Sophie

**Avantages** :
- ✅ Pas de tiers — flux Sophie ↔ ton serveur ↔ Google direct
- ✅ Tu peux restreindre les scopes (juste `calendar.events.create`, pas de `calendar.readonly` global)
- ✅ Audit log côté toi

**Inconvénients** :
- 🛠️ ~1 journée de dev + maintenance
- 🔄 OAuth refresh tokens à gérer (un incident = Sophie qui crash)
- 📉 Pas de fallback si ton Worker est down

**Reco config minimale** : Cloudflare Worker, Hono, scopes `https://www.googleapis.com/auth/calendar.events`, secret bearer en env var.

---

## Option C — n8n / Zapier MCP bridge

Si Salim a déjà un compte n8n ou Zapier, ces plateformes ont des **MCP server adapters** émergents qui exposent leurs intégrations comme un MCP générique.

**Setup** :
1. Crée un workflow n8n / Zapier qui prend un payload JSON et crée un event Calendar
2. Active l'option « Expose as MCP » (n8n a ça en bêta, Zapier via leur Apps API)
3. URL MCP générée → ajout dans IgnitionRAG agent

**Avantages** :
- ✅ Si déjà sur n8n/Zapier, c'est 5 minutes
- ✅ Visual flow, easy à modifier (ajouter un Slack alert post-booking par exemple)

**Inconvénients** :
- 💰 Coût mensuel n8n / Zapier
- 🐌 Latence ajoutée (Sophie → MCP → n8n → Google)
- 🔧 Pas le meilleur ratio puissance/dépendance

---

## Comparatif rapide

| Critère | A · Composio | B · Self-deploy | C · n8n/Zapier |
|---|---|---|---|
| Time-to-ship | 30 min | 1 journée | 30 min (si déjà n8n) |
| Coût mensuel | ~5-20 $ | ~0 $ (Cloudflare free tier) | ~20-50 $ |
| Souveraineté data | Composio | 100% toi | Plateforme tierce |
| Maintenance | Aucune | Refresh tokens, monitoring | Aucune |
| Audit / RGPD | DPA Composio | Sous ton contrôle | DPA n8n/Zapier |

**Recommandation** : **Option A (Composio) pour démarrer** — Sophie tourne en 30 min, on observe le volume réel, on bascule en B si besoin de souveraineté ou si le coût scale.

Si tu vises le marché enterprise FR (santé, banque) où le DPO sera regardant : **Option B direct**.

---

## Scopes Google Calendar à demander

Quel que soit le path :

```
https://www.googleapis.com/auth/calendar.events       # créer/modifier événements
https://www.googleapis.com/auth/calendar.readonly     # lire la dispo (option A inclut souvent les deux)
```

Pas besoin de `calendar` (full access) — `calendar.events` suffit pour créer un event avec Meet.
Pour activer Meet auto sur l'event :
```json
{
  "conferenceData": {
    "createRequest": {
      "requestId": "<uuid>",
      "conferenceSolutionKey": { "type": "hangoutsMeet" }
    }
  }
}
```
+ paramètre `conferenceDataVersion=1` à l'appel API.

---

## Tests d'acceptance Sophie

Une fois le MCP branché, valider que Sophie :

1. ✅ Répond à « Tu peux me bloquer un créneau cette semaine ? » par 3 slots libres réels
2. ✅ Crée un event quand le prospect choisit un slot — vérifier dans Google Calendar de Salim
3. ✅ Le lien Meet est dans la description de l'event ET dans la confirmation envoyée à Sophie
4. ✅ L'invitation email est envoyée au prospect (avec le bon prénom/email)
5. ✅ Si Sophie tente de créer un slot occupé, elle reçoit l'erreur et propose un autre créneau
6. ✅ La timezone est `Europe/Paris` par défaut (vérifier en plein hiver et plein été pour DST)
