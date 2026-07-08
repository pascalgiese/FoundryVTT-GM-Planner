# Projektspezifikation – FoundryVTT GM-Planner

## Ziel

Ein Web-Tool für Pathfinder-2e-Spielleiter:innen zum Vorbereiten von Encounters und
(optional) zum Live-Tracking von Initiative während der Session. Portfolio-Projekt zum
Erlernen von TypeScript + Angular (Frontend) und Node/Express + TypeScript (Backend).

## Zielgruppe & Nutzen

In erster Linie: du selbst als GM. Sekundär: Portfolio-Projekt für Bewerbungen im
.NET-/Fullstack-Umfeld, das TypeScript-Praxis über den .NET-Stack hinaus zeigt.

## Features – MVP

1. **Bestiary-Browser** – Monster durchsuchen/filtern (Name, Level, Traits)
2. **Encounter Builder** – Partygröße/-level eingeben, Monster hinzufügen, live berechnetes
   XP-Budget mit Schwierigkeitsgrad (Trivial/Low/Moderate/Severe/Extreme)
3. **Encounters speichern/laden**

## Features – Stretch Goals

4. **Live-Initiative-Tracker** per WebSocket (GM-View + separater, read-only Player-View-Link)
5. **Condition-Tracker** an Combatants

## Nicht-Ziele (bewusst außerhalb des Scopes)

- Kein Ersatz für Foundry VTT selbst – keine Kartenintegration, kein VTT-Grid, kein
  Charakterblatt-Management
- Kein Multi-Campaign-/User-Account-System für die MVP-Phase (kann später als eigenes
  Ticket nachgezogen werden)
- Keine mobile App – responsive Web reicht

Diese Liste ist genauso wichtig wie die Feature-Liste – sie verhindert, dass sich das
Projekt beim Basteln unkontrolliert aufbläht.

## Tech-Stack

**Frontend:** Angular (aktuelle Version – Standalone Components + Zoneless Change Detection
sind mittlerweile Default), Signals für State, HttpClient, Vitest als Testrunner

**Backend:** Node.js + Express + TypeScript, Prisma ORM + SQLite, Zod für
Request-Validation, Socket.io (Stretch)

**Datenquelle:** Statischer JSON-Datensatz von Pf2ools-data, einmalig per Seed-Skript in
die lokale DB eingelesen – kein Live-Scraping der Archives of Nethys, um Fragilität und
unnötige Last auf deren Infrastruktur zu vermeiden.

**DevOps:** Docker Compose (lokal), GitHub Actions (CI), ESLint + Prettier, npm Workspaces

## Architektur (Kurzform)

```
Angular Client (Signals, Standalone)
        |  REST (HttpClient)
        v
Express + TS API  -->  Prisma ORM  -->  SQLite
        |
        +-- Socket.io (Stretch: Live-Initiative-Sync GM <-> Player-View)

Pf2ools-data (JSON) --> Seed-Skript --> SQLite (einmalig)
```

## Lizenz-/Attribution-Hinweis

Das Projekt nutzt Pathfinder-2e-Regelinhalte. Für ein kostenloses, nicht-kommerzielles
Fan-Tool dieser Art (Encounter-Builder, Bestiary-Referenz) ist Paizos **Community Use
Policy** einschlägig – **nicht** die Fan Content Policy, die Regelwerke/Charaktergeneratoren
ausdrücklich ausschließt. Pflichttext für den README-Disclaimer und Link siehe
`docs/RESOURCES.md`.
