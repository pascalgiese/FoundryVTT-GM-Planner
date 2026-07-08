// seed.ts
//
// TODO (du): Pf2ools-data-Kreaturendaten einmalig in die SQLite-DB einlesen (ueber Prisma).
//
// Hinweise:
//   - Nur die Felder uebernehmen, die du wirklich brauchst (Name, Level, Traits, Quelle) -
//     nicht den kompletten Statblock. Erweitern kannst du spaeter.
//   - Seed-Skript idempotent gestalten (mehrfaches Ausfuehren erzeugt keine Duplikate)
//     -> guter Anlass, sich mit Prisma `upsert` vertraut zu machen
//   - Lizenz-/Attribution-Hinweise im Pf2ools-data-Repo lesen, bevor du die Daten uebernimmst
//
// Bezug: Sprint-Ticket GMPL-6
// Quelle: https://github.com/Pf2ools/pf2ools-data
