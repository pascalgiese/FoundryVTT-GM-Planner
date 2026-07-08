// monsters.routes.ts
//
// TODO (du): Express-Router für die Bestiary-Suche.
//
// Benötigter Endpoint: GET /monsters
//   - Query-Parameter: ?search=<string>, ?minLevel=<number>, ?maxLevel=<number>
//   - Query-Parameter VOR dem DB-Zugriff validieren (z.B. mit Zod) statt ungeprüft
//     durchzureichen
//   - Pagination einplanen – Pf2ools-data enthält mehrere hundert Kreaturen, nicht
//     alles auf einmal zurückgeben
//
// Bezug: Sprint-Ticket GMPL-7
// Docs: siehe ../../docs/RESOURCES.md -> Express Routing Guide
