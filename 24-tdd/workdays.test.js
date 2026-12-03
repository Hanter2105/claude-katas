import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import { workdaysUntil } from './workdays.js';

// Konvention: heute zählt nicht mit, das Zieldatum zählt mit.
test('überspringt das Wochenende: von Freitag bis Montag ist 1 Werktag', (t) => {
  mock.timers.enable({ apis: ['Date'], now: new Date(2026, 11, 4) }); // Fr, 4.12.2026
  t.after(() => mock.timers.reset());

  assert.equal(workdaysUntil(new Date(2026, 11, 7)), 1); // Mo, 7.12.2026
});
