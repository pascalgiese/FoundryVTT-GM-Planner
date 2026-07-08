# Prisma

Bewusst noch **keine** `schema.prisma` in diesem Ordner: `npx prisma init` legt diese Datei
selbst an und bricht ab, wenn schon eine existiert. Führ den Befehl selbst aus, das gehört
zum Setup-Lernprozess.

## schema.prisma (von dir zu schreiben)

Grobe Entitäten, die du modellieren wirst:

- `Monster` (id, name, level, traits, source, ...)
- `Encounter` (id, name, partyLevel, partySize, createdAt)
- `EncounterMonster` (Join-Tabelle: encounterId, monsterId, count) – ein Encounter kann
  dasselbe Monster mehrfach enthalten!

**Hinweis:** Denk früh über die Beziehung Encounter <-> Monster nach. Das ist ein
Many-to-Many mit einem Zusatzfeld (`count`) – klassischer Fall für eine **explizite**
Join-Tabelle statt eines impliziten Prisma-Many-to-Many.

## Quellen

- Prisma Schema Reference: https://www.prisma.io/docs/orm/reference/prisma-schema-reference
- Prisma Relations Guide: https://www.prisma.io/docs/orm/prisma-schema/data-model/relations

## Bezug

Sprint-Tickets GMPL-5, GMPL-9
