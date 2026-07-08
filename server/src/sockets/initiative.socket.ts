// initiative.socket.ts  (Stretch Goal)
//
// TODO (du): Live-Sync fuer den Initiative-Tracker per Socket.io.
//
// Konzept: Pro Encounter ein Socket.io-Room, GM-View und Player-View(s) teilen sich den
// Zustand ueber Broadcasts in diesem Room.
//
// Hinweise:
//   - GM-Aktionen (Reihenfolge aendern, Combatant hinzufuegen/entfernen, Condition setzen)
//     loesen ein Event aus, das an alle im Room gebroadcastet wird (z.B. "initiative:update")
//   - Player-View sollte read-only sein - keine Mutationen vom Client erlauben, die nicht
//     vom GM autorisiert sind. Einfachste Loesung: GM bekommt beim Erstellen des Encounters
//     ein Secret/Token, Player-Links sind nur lesend
//
// Bezug: Sprint-Ticket GMPL-13
// Docs: https://socket.io/docs/v4/rooms/
