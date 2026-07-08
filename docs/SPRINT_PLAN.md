# Sprint Plan – FoundryVTT GM-Planner

Format angelehnt an ein Backlog: jedes Ticket hat eine kurze Beschreibung, ggf. einen
fachlichen Hinweis, und eine Definition of Done (DoD). Reihenfolge = Priorität. Ein Ticket
gilt erst als "done", wenn die DoD erfüllt ist – nicht wenn "es halt irgendwie läuft".

---

## Sprint 0 – Projekt-Setup

### GMPL-1: Repository & Workspace-Struktur
**Beschreibung:** Git-Repo initialisieren, npm-Workspace-Struktur für `client`/`server`/`shared`
aufsetzen, `.gitignore` anlegen (node_modules, dist, .env, *.db).
**DoD:** `git init`, erster Commit, Root-`package.json` mit `workspaces`-Feld existiert.

### GMPL-2: Angular-Client bootstrappen
**Beschreibung:** `ng new client` im `client/`-Verzeichnis ausführen.
**Hinweis:** Aktuelle Angular-Versionen nutzen standardmäßig Standalone Components +
Zoneless Change Detection – bei den CLI-Prompts einfach den Defaults folgen.
**DoD:** `ng serve` zeigt die Default-Angular-Startseite unter localhost:4200.

### GMPL-3: Express/TS-Server bootstrappen
**Beschreibung:** `server/` mit `npm init`, TypeScript, Express, `tsx` (Dev-Reload) aufsetzen.
**DoD:** `GET /health` liefert `{ "status": "ok" }`.

### GMPL-4: Docker Compose für lokales Dev-Setup
**Beschreibung:** `docker-compose.yml` im Root, das Client- und Server-Container startet.
**DoD:** `docker compose up` startet beide Dienste gleichzeitig, beide erreichbar.

---

## Sprint 1 – Datenlayer & Bestiary

### GMPL-5: Prisma-Schema für Monster
**Beschreibung:** `Monster`-Model in `server/prisma/schema.prisma` definieren.
**DoD:** `npx prisma migrate dev` läuft ohne Fehler, Tabelle existiert in der SQLite-DB.

### GMPL-6: Seed-Skript für Pf2ools-Daten
**Beschreibung:** Siehe `server/src/data/seed.ts`.
**DoD:** Nach `npx prisma db seed` sind alle Kreaturen aus dem Datenset in der DB,
wiederholtes Ausführen erzeugt keine Duplikate.

### GMPL-7: GET /monsters Endpoint
**Beschreibung:** Siehe `server/src/routes/monsters.routes.ts`.
**DoD:** Endpoint unterstützt Suche + Level-Filter, validiert Query-Parameter, gibt
paginierte Ergebnisse zurück.

### GMPL-8: Angular Bestiary-Browser
**Beschreibung:** MonsterService (HttpClient) + Komponente mit Such-Input (debounced) und
Liste.
**DoD:** Suche nach Namen/Level filtert die angezeigte Liste live, ohne bei jedem
Tastendruck einen Request zu feuern.

---

## Sprint 2 – Encounter Builder

### GMPL-9: Prisma-Schema für Encounter
**Beschreibung:** `Encounter` + `EncounterMonster` (Join-Tabelle mit `count`-Feld).
**DoD:** Migration läuft, Beziehung Encounter <-> Monster ist many-to-many mit Zusatzfeld.

### GMPL-10: XP-Budget-/Schwierigkeitsgrad-Berechnung
**Beschreibung:** Siehe `server/src/services/encounter-difficulty.service.ts`.
**DoD:** Für ein Beispiel-Encounter (z.B. 4 Level-3-Charaktere gegen 2 Level-3-Monster)
liefert die Funktion die korrekte Einstufung, verglichen mit der offiziellen Regel.

### GMPL-11: Angular Encounter-Builder-UI
**Beschreibung:** Monster aus dem Bestiary-Browser zum Encounter hinzufügen/entfernen,
Live-Anzeige der Schwierigkeit.
**DoD:** Schwierigkeitsanzeige aktualisiert sich sofort bei jeder Änderung, ohne Page-Reload.

### GMPL-12: CRUD für Encounters
**Beschreibung:** Siehe `server/src/routes/encounters.routes.ts` + Angular-Integration
(Speichern/Laden-Buttons).
**DoD:** Ein gespeicherter Encounter lässt sich nach Neuladen der Seite wieder öffnen.

---

## Sprint 3 – Stretch: Live-Initiative-Tracker

### GMPL-13: Socket.io-Server-Setup
**Beschreibung:** Siehe `server/src/sockets/initiative.socket.ts`.
**DoD:** Zwei Browser-Tabs im selben Encounter-Room sehen Änderungen des jeweils anderen
in Echtzeit.

### GMPL-14: Angular Socket-Integration
**Beschreibung:** Client verbindet sich beim Öffnen eines Encounters automatisch mit dem
richtigen Room.
**DoD:** Reconnect nach Verbindungsabbruch funktioniert ohne manuellen Reload.

### GMPL-15: Condition-Tracker
**Beschreibung:** Combatants können Conditions (z.B. Frightened, Sickened) zugewiesen
bekommen, inkl. Kurzbeschreibung.
**DoD:** Conditions sind sichtbar im GM- und Player-View, synchron.

---

## Sprint 4 – Deploy & Portfolio-Politur

### GMPL-16: CI-Pipeline
**Beschreibung:** GitHub Actions Workflow: Lint, Build, Test bei jedem Push.
**DoD:** Grüner Badge im README.

### GMPL-17: Deployment
**Beschreibung:** Backend z.B. auf Render/Fly.io, Frontend-Build auf Vercel/Netlify.
**DoD:** Öffentlich erreichbare URL, verlinkt im README.

### GMPL-18: README + Lizenzhinweis
**Beschreibung:** Screenshots, Architekturdiagramm, kurze Projektbeschreibung,
Paizo-Community-Use-Policy-Hinweis (siehe `docs/RESOURCES.md`).
**DoD:** Jemand, der das Repo zum ersten Mal sieht, versteht in 60 Sekunden, was das
Projekt tut und warum.
