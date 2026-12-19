"use strict";
const fs = require("fs"), assert = require("assert"), path = require("path");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const m = html.match(/\/\* === LOGIC START[\s\S]*?=== LOGIC END === \*\//);
assert(m, "logic block found");
const ctx = {};
new Function("ctx", m[0] + "\nctx.SPECIES=SPECIES;ctx.HABITATS=HABITATS;ctx.GAME=GAME;ctx.levelFor=levelFor;ctx.pointsFor=pointsFor;ctx.judge=judge;ctx.shuffle=shuffle;ctx.makeDeck=makeDeck;ctx.outcome=outcome;")(ctx);
const { SPECIES, HABITATS, GAME, levelFor, pointsFor, judge, makeDeck, outcome } = ctx;

assert.strictEqual(SPECIES.length, 24, "24 species");
const names = new Set(SPECIES.map(s => s.name));
assert.strictEqual(names.size, 24, "unique names");
for (const s of SPECIES) {
  assert(HABITATS[s.habitat], "valid habitat " + s.name);
  assert(s.latin && s.emoji && s.hint && s.fact, "complete fields " + s.name);
}
for (const h of Object.keys(HABITATS))
  assert.strictEqual(SPECIES.filter(s => s.habitat === h).length, 8, "8 species per habitat: " + h);

assert.strictEqual(levelFor(0), 1); assert.strictEqual(levelFor(6), 2);
assert.strictEqual(levelFor(24), 5); assert.strictEqual(levelFor(999), 5);
assert.strictEqual(pointsFor(1), 100); assert.strictEqual(pointsFor(3), 300); assert.strictEqual(pointsFor(99), 500);
assert(judge(SPECIES[0], SPECIES[0].habitat));
assert(!judge(SPECIES[0], SPECIES[0].habitat === "lua" ? "song" : "lua"));

let seed = 42; const rand = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const deck = makeDeck(rand);
assert.strictEqual(deck.length, 24);
assert.strictEqual(new Set(deck.map(s => s.name)).size, 24, "deck is a permutation");

assert.strictEqual(outcome({level:1,correct:0,lives:3,timeLeft:90}), "playing");
assert.strictEqual(outcome({level:5,correct:30,lives:3,timeLeft:10}), "win");
assert.strictEqual(outcome({level:2,correct:6,lives:0,timeLeft:10}), "lose-lives");
assert.strictEqual(outcome({level:2,correct:6,lives:2,timeLeft:0}), "lose-time");
assert.strictEqual(outcome({level:5,correct:24,lives:2,timeLeft:0}), "win");

assert(!/https?:\/\//.test(html.replace("https://nimblefox.ai/upload", "")), "no external resources");
assert(!/<script[^>]+src=|<link[^>]+href=/.test(html), "self-contained, no external js/css");
console.log("All logic tests passed (" + SPECIES.length + " species, 3 habitats).");
