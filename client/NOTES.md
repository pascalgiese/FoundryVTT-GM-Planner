# Client (Angular)

Diesen Ordner nicht manuell mit Dateien füllen – lass die Angular CLI die Struktur
generieren, das gehört zum Lernprozess dazu (und `ng new` erwartet ohnehin ein leeres
Zielverzeichnis).

## Was du selbst tun musst

1. Angular CLI installieren, falls noch nicht vorhanden: `npm install -g @angular/cli`
2. In diesem Verzeichnis: `ng new client` (bzw. eine Ebene höher, je nachdem wie du dein
   npm Workspace strukturierst – siehe GMPL-1 im Sprint-Plan)
3. Bei den CLI-Prompts den Defaults folgen – Standalone Components und Zoneless Change
   Detection sind aktuell bereits Standard, nichts manuell umbiegen

## Grobstruktur, die danach bei dir entsteht

- `src/app/bestiary/` – Monster-Suche & -Liste
- `src/app/encounter-builder/` – Encounter zusammenstellen + XP-Budget-Anzeige
- `src/app/core/services/` – HTTP-Services (MonsterService, EncounterService)

## Worauf achten

- State über Signals (`signal()`, `computed()`) lösen, nicht über manuell verwaltete
  Subjects
- Für die Monster-Suche: bewusst entscheiden, ob/wie du das Such-Input debounced, damit
  nicht bei jedem Tastendruck ein Request rausgeht
- `provideHttpClient()` zentral einbinden, nicht pro Komponente neu konfigurieren

## Quellen

Siehe `../docs/RESOURCES.md` – Abschnitt Angular.
