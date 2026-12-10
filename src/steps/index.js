// Reihenfolge aller Schritte. Neue Schritte HINTEN anhängen.
// Jeder Schritt baut auf allen vorherigen auf (Schritt N = Schritte 0..N nacheinander ausgeführt).
import raum from './00-raum.js';
import decke from './01-decke.js';

export const steps = [
  raum,
  decke,
];
