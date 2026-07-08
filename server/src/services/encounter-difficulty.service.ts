// encounter-difficulty.service.ts
//
// TODO (du): Kernlogik der PF2e-Encounter-Schwierigkeit.
//
// Grobablauf:
//   1. Party-Level + Party-Groesse -> XP-Budget ermitteln
//   2. Jedes Monster im Encounter -> XP-Beitrag relativ zum Party-Level berechnen
//   3. Summe der Beitraege vs. Budget -> Einstufung
//      (Trivial / Low / Moderate / Severe / Extreme)
//
// WICHTIG: Die exakten Tabellenwerte (Budget je Schwierigkeitsgrad, XP je Level-Differenz,
// Anpassung bei abweichender Party-Groesse) unbedingt gegen die offizielle Regel
// gegenchecken statt aus dem Gedaechtnis hart zu codieren.
// Quelle: Archives of Nethys, "Building Encounters"
//   -> https://2e.aonprd.com/Rules.aspx?ID=2716
//
// Als GM kennst du die Tabelle vermutlich eh im Schlaf - der Hinweis ist eher fuer mich
// als fuer dich gedacht.
//
// Bezug: Sprint-Ticket GMPL-10
