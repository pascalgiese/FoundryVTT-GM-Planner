# Server (Express + TypeScript)

## Was du selbst tun musst

1. `npm init -y` in diesem Ordner, dann TypeScript + Express + Dev-Dependencies installieren
2. `tsconfig.json` selbst konfigurieren (`strict: true` empfohlen)
3. Erster Meilenstein: minimaler Health-Check-Endpoint `GET /health` -> `{ status: "ok" }`

## Struktur

- `src/routes/` – Express-Router pro Ressource, aktuell mit Kommentar-Stubs befüllt
  (`monsters.routes.ts`, `encounters.routes.ts`)
- `src/services/` – Geschäftslogik, getrennt von den Routen
  (`encounter-difficulty.service.ts`)
- `src/data/` – Seed-Skript für Pf2ools-Daten (`seed.ts`)
- `src/sockets/` – Stretch: Socket.io-Logik für Live-Initiative (`initiative.socket.ts`)
- `prisma/` – bewusst noch ohne `schema.prisma`, siehe `prisma/NOTES.md`

Jede Stub-Datei enthält nur Kommentare mit der fachlichen Aufgabenstellung, keine Logik.

## Quellen

Siehe `../docs/RESOURCES.md` – Abschnitt Backend.
