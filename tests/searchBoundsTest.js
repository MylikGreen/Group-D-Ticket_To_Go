const test = require("node:test");
const assert = require("node:assert");
const {
  isValidSearchQuery,
  safeReadAt,
  clampPagination,
  safeSliceResults,
  boundedSearch,
} = require("../js/searchBounds.js");

test("searchBounds CWE-125 out-of-bounds protections", async (t) => {
  await t.test("safeReadAt blocks negative and out-of-range indices", () => {
    const cards = ["Addition", "Subtraction"];
    assert.strictEqual(safeReadAt(cards, -1), null);
    assert.strictEqual(safeReadAt(cards, 2), null);
    assert.strictEqual(safeReadAt(cards, 999), null);
    assert.strictEqual(safeReadAt(cards, 1.5), null);
    assert.strictEqual(safeReadAt(cards, 0), "Addition");
    assert.strictEqual(safeReadAt(cards, 1), "Subtraction");
  });

  await t.test("clampPagination normalizes negative and oversized bounds", () => {
    assert.deepStrictEqual(clampPagination(-10, -5, 50), { offset: 0, limit: 50 });
    assert.deepStrictEqual(clampPagination(5, 9999, 50), { offset: 5, limit: 50 });
    assert.deepStrictEqual(clampPagination(10, 20, 50), { offset: 10, limit: 20 });
  });

  await t.test("safeSliceResults safely clamps slice boundaries", () => {
    const items = ["a", "b", "c", "d"];
    assert.deepStrictEqual(safeSliceResults(items, -5, 2), ["a", "b"]);
    assert.deepStrictEqual(safeSliceResults(items, 2, 100), ["c", "d"]);
    assert.deepStrictEqual(safeSliceResults(items, 50, 10), []);
  });

  await t.test("boundedSearch filters matching flashcards/concepts within bounds", () => {
    const sampleCards = [
      { front: "Addition", back: "Combining numbers" },
      { front: "Division", back: "Splitting into equal parts" },
      { front: "Algebra", back: "Addition with variables" },
    ];
    const results = boundedSearch(sampleCards, "addition", { offset: 0, limit: 1 });
    assert.strictEqual(results.length, 1);
    assert.strictEqual(results[0].front, "Addition");
  });

  await t.test("isValidSearchQuery rejects oversized or empty queries", () => {
    assert.strictEqual(isValidSearchQuery(""), false);
    assert.strictEqual(isValidSearchQuery("a".repeat(256)), false);
    assert.strictEqual(isValidSearchQuery("division"), true);
  });
});