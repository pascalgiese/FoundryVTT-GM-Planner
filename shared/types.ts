// types.ts
//
// TODO (du): Gemeinsame TypeScript-Types zwischen Client und Server, z.B.:
//   - Monster (id, name, level, traits, source, ...)
//   - Encounter (id, name, partyLevel, partySize, monsters: EncounterMonsterEntry[])
//   - EncounterDifficulty ("trivial" | "low" | "moderate" | "severe" | "extreme")
//
// Setup-Hinweis: Fuer echten Nutzen brauchst du ein npm Workspace, damit `shared` als
// eigenes Package sowohl in `client` als auch `server` importierbar ist. Wenn dir das zu
// Beginn zu viel Setup ist, pflege die Types erstmal doppelt (client + server getrennt)
// und zieh das Workspace-Setup als eigene Story spaeter nach - lieber sauber priorisiert
// als am Anfang blockiert.
//
// Quelle: https://docs.npmjs.com/cli/v10/using-npm/workspaces
