
const test = require("node:test");
const assert = require("node:assert/strict");

const {
  validateTextInput,
  validateDeckName,
  validateFlashcard,
} = require("../js/inputValidation.js");

test("General input validation", async (t) => {
  await t.test("rejects null input", () => {
    assert.equal(validateTextInput(null, 60), false);
  });

  await t.test("rejects undefined input", () => {
    assert.equal(validateTextInput(undefined, 60), false);
  });

  await t.test("rejects non-string input", () => {
    assert.equal(validateTextInput(123, 60), false);
  });

  await t.test("rejects empty input", () => {
    assert.equal(validateTextInput("", 60), false);
  });

  await t.test("rejects whitespace-only input", () => {
    assert.equal(validateTextInput("   ", 60), false);
  });

  await t.test("rejects invalid length restrictions", () => {
    assert.equal(validateTextInput("Biology", -1), false);
  });

  await t.test("accepts valid text", () => {
    assert.equal(validateTextInput("Biology", 60), true);
  });
});

test("Deck name validation", async (t) => {
  await t.test("accepts a valid deck name", () => {
    assert.equal(validateDeckName("Operating Systems"), true);
  });

  await t.test("accepts exactly 60 characters", () => {
    assert.equal(validateDeckName("a".repeat(60)), true);
  });

  await t.test("rejects more than 60 characters", () => {
    assert.equal(validateDeckName("a".repeat(61)), false);
  });

  await t.test("rejects empty deck names", () => {
    assert.equal(validateDeckName(""), false);
  });

  await t.test("accepts legitimate apostrophes", () => {
    assert.equal(validateDeckName("Banker's Algorithm"), true);
  });
});

test("Flashcard validation", async (t) => {
  await t.test("accepts a valid flashcard", () => {
    assert.equal(
      validateFlashcard("What is SQL?", "Structured Query Language"),
      true
    );
  });

  await t.test("rejects an empty front", () => {
    assert.equal(validateFlashcard("", "Answer"), false);
  });

  await t.test("rejects an empty back", () => {
    assert.equal(validateFlashcard("Question", ""), false);
  });

  await t.test("rejects non-string content", () => {
    assert.equal(validateFlashcard("Question", 123), false);
  });

  await t.test("accepts exactly 1000 characters", () => {
    assert.equal(
      validateFlashcard("a".repeat(1000), "Answer"),
      true
    );
  });

  await t.test("rejects an oversized front", () => {
    assert.equal(
      validateFlashcard("a".repeat(1001), "Answer"),
      false
    );
  });

  await t.test("rejects an oversized back", () => {
    assert.equal(
      validateFlashcard("Question", "a".repeat(1001)),
      false
    );
  });

  await t.test("accepts legitimate SQL study material", () => {
    assert.equal(
      validateFlashcard(
        "What does SELECT do?",
        "SELECT * FROM Students;"
      ),
      true
    );
  });
});
