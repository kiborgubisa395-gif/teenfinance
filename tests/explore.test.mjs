import test from "node:test";
import assert from "node:assert/strict";
import { exploreCategories, exploreLessons, planets } from "../src/lib/explore-content.ts";
import { initialState, balance, validLedger } from "../src/lib/model.ts";

test("all categories have unique lessons and supported experiences", () => {
  assert.equal(new Set(exploreLessons.map(l => l.id)).size, exploreLessons.length);
  const experiences = ["planets","flight","aircraft","forces","water","satellites","timeline","matter","earth","patterns","ecosystem","fractions","traffic","animals","climate"];
  for (const c of exploreCategories) assert.ok(exploreLessons.some(l => l.category === c.id));
  for (const l of exploreLessons) {
    assert.ok(experiences.includes(l.experience));
    assert.ok(exploreCategories.some(c => c.id === l.category));
    assert.ok(l.correct === 0 || l.correct === 1);
    assert.ok(l.source.startsWith("https://") && /^\d{4}-\d{2}-\d{2}$/.test(l.verified));
    for (const t of [l.title,l.summary,l.body,l.fact,l.question,...l.answers]) {
      assert.equal(t.length, 3);
      assert.ok(t.every(x => x.trim().length > 0));
    }
  }
});
test("planet comparisons use positive values in orbital order", () => {
  assert.equal(planets.length, 8);
  planets.forEach((p,i) => { assert.ok(p.diameter > 0 && p.distance > 0); if (i) assert.ok(p.distance > planets[i-1].distance); });
});
test("exploration progress can coexist with the finance ledger", () => {
  const s = structuredClone(initialState);
  s.explore = { lessons: { "solar-system": { started: true, explored: true, complete: true } }, recent: ["solar-system"] };
  assert.equal(balance(s), 500000);
  assert.equal(validLedger(s), true);
});

