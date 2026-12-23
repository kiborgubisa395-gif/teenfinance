import test from "node:test";
import assert from "node:assert/strict";
import { initialState, balance, savedFor, validLedger, migrate, xp, level } from "../src/lib/model.ts";

test("starting wallet and learning progress", () => {
  assert.equal(balance(initialState), 500000);
  assert.equal(xp(initialState), 0);
  assert.equal(level(initialState), 1);
});
test("saving and returning money conserve the total", () => {
  const s = structuredClone(initialState);
  s.goals.push({ id: "g", name: "Book", target: 100000 });
  s.transactions.push({ id: "s", kind: "save", amount: 40000, category: "Book", date: "2026-12-23", description: "", goalId: "g" });
  s.transactions.push({ id: "r", kind: "release", amount: 10000, category: "Book", date: "2026-12-23", description: "", goalId: "g" });
  assert.equal(balance(s), 470000);
  assert.equal(savedFor(s, "g"), 30000);
  assert.equal(validLedger(s), true);
});
test("overspending and excessive releases are rejected", () => {
  const s = structuredClone(initialState);
  s.transactions.push({ id: "e", kind: "expense", amount: 500001, category: "cat:food", date: "", description: "" });
  assert.equal(validLedger(s), false);
  const r = structuredClone(initialState);
  r.transactions.push({ id: "r", kind: "release", amount: 1, category: "Goal", date: "", description: "", goalId: "g" });
  assert.equal(validLedger(r), false);
});
test("legacy savings are preserved", () => {
  const s = migrate(JSON.stringify({ balance: 425000, savings: 75000, goal: 100000, lastAmount: 15000 }));
  assert.equal(balance(s), 425000);
  assert.equal(savedFor(s, "legacy-goal"), 75000);
  assert.equal(s.goals[0].target, 100000);
});
test("XP and levels are derived from completed activities", () => {
  const s = structuredClone(initialState);
  s.lessons = ["budget", "saving", "inflation"];
  s.quizzes = ["budget", "saving"];
  assert.equal(xp(s), 120);
  assert.equal(level(s), 2);
});
