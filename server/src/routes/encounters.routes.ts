// encounters.routes.ts
//
// TODO (du): CRUD-Endpoints für Encounters.
//   - POST   /encounters        -> neuen Encounter anlegen
//   - GET    /encounters/:id    -> Encounter laden (inkl. enthaltener Monster)
//   - PUT    /encounters/:id    -> Encounter aktualisieren
//   - DELETE /encounters/:id    -> Encounter loeschen
//
// Design-Entscheidung, die DU bewusst triffst: Wird die XP-Budget-/Schwierigkeits-
// berechnung serverseitig bei jedem Save neu berechnet (Single Source of Truth), oder
// reicht die clientseitige Berechnung? Beides hat Trade-offs (Konsistenz vs. Einfachheit)
// - nicht einfach die Variante nehmen, die zuerst am einfachsten aussieht.
//
// Bezug: Sprint-Ticket GMPL-12
