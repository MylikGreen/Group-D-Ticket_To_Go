// Unit tests for deck creation and card creation
// (js/main.js + js/inputValidation.js + js/decks.js)
// Run with: npm test

const { JSDOM } = require("jsdom");
const { describe, test, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const mainCode = fs.readFileSync(path.join(root, "js", "main.js"), "utf8");
const validationCode = fs.readFileSync(path.join(root, "js", "inputValidation.js"), "utf8");
const decksCode = fs.readFileSync(path.join(root, "js", "decks.js"), "utf8");
// Use the real page markup so the test breaks if an id in decks.html changes
const decksHtml = fs.readFileSync(path.join(root, "pages", "decks.html"), "utf8");

// Build a fresh My Decks page and run the page scripts in it, in the same order as the
// <script> tags in decks.html. They go in one eval because top-level let/const stay
// private to each eval.
function loadPage(storedDecks) {
  const dom = new JSDOM(decksHtml, {
    url: "https://example.com/pages/decks.html",
    runScripts: "outside-only",
  });
  // Simulate a returning visitor: put saved decks in localStorage before the page code runs
  if (storedDecks) dom.window.localStorage.setItem("decks", storedDecks);
  dom.window.eval([mainCode, validationCode, decksCode].join("\n"));
  return dom;
}

// Type a name into the "new deck" form and submit it
function createDeck(dom, name) {
  const { document, Event } = dom.window;
  document.getElementById("new-deck-name").value = name;
  document
    .getElementById("new-deck-form")
    .dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}

// Click Edit on the first deck in the list to open the card editor
function openFirstDeck(dom) {
  const { document } = dom.window;
  const edit = [...document.querySelectorAll("#decks button")].find(
    (b) => b.textContent === "Edit",
  );
  edit.click();
}

// Fill in and submit the "add a card" form
function createCard(dom, front, back) {
  const { document, Event } = dom.window;
  document.getElementById("card-front").value = front;
  document.getElementById("card-back").value = back;
  document
    .getElementById("card-form")
    .dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}

// Read the decks that were saved to localStorage
function savedDecks(dom) {
  return JSON.parse(dom.window.localStorage.getItem("decks") || "[]");
}

describe("Deck creation", () => {
  let dom;
  beforeEach(() => {
    dom = loadPage();
  });

  test("starts with the empty-state message and nothing saved", () => {
    assert.match(dom.window.document.getElementById("decks").textContent, /No decks yet/);
    assert.deepEqual(savedDecks(dom), []);
  });

  test("creates a deck with the given name and no cards", () => {
    createDeck(dom, "Biology Ch. 3");

    const decks = savedDecks(dom);
    assert.equal(decks.length, 1);
    assert.equal(decks[0].name, "Biology Ch. 3");
    assert.deepEqual(decks[0].cards, []);
    assert.ok(decks[0].id, "deck should get an id");
  });

  test("trims spaces around the name", () => {
    createDeck(dom, "   Chemistry   ");
    assert.equal(savedDecks(dom)[0].name, "Chemistry");
  });

  test("rejects an empty name and shows an error", () => {
    createDeck(dom, "");

    assert.deepEqual(savedDecks(dom), []);
    assert.equal(
      dom.window.document.getElementById("deck-error").textContent,
      "Deck names must contain between 1 and 60 characters.",
    );
  });

  test("rejects a name longer than 60 characters", () => {
    createDeck(dom, "x".repeat(61));

    assert.deepEqual(savedDecks(dom), []);
    assert.match(dom.window.document.getElementById("deck-error").textContent, /1 and 60/);
  });

  test("accepts a name of exactly 60 characters", () => {
    createDeck(dom, "x".repeat(60));
    assert.equal(savedDecks(dom)[0].name.length, 60);
  });

  test("rejects a name that is only spaces", () => {
    createDeck(dom, "     ");
    assert.deepEqual(savedDecks(dom), []);
  });

  test("shows the new deck in the list and clears the input and error", () => {
    createDeck(dom, "");
    createDeck(dom, "History");

    const { document } = dom.window;
    assert.match(document.getElementById("decks").textContent, /History/);
    assert.match(document.getElementById("decks").textContent, /0 cards/);
    assert.equal(document.getElementById("new-deck-name").value, "");
    assert.equal(document.getElementById("deck-error").textContent, "");
  });

  test("gives every deck a different id", () => {
    createDeck(dom, "One");
    createDeck(dom, "Two");

    const [a, b] = savedDecks(dom);
    assert.notEqual(a.id, b.id);
  });

  test("keeps decks after a page reload (loaded back from localStorage)", () => {
    createDeck(dom, "Persistent");
    const stored = dom.window.localStorage.getItem("decks");

    const reloaded = loadPage(stored);
    assert.match(reloaded.window.document.getElementById("decks").textContent, /Persistent/);
  });
});

describe("Card creation", () => {
  let dom;
  beforeEach(() => {
    dom = loadPage();
    createDeck(dom, "Vocab");
    openFirstDeck(dom);
  });

  test("adds a card with front, back, and status 'new'", () => {
    createCard(dom, "Hola", "Hello");

    const cards = savedDecks(dom)[0].cards;
    assert.equal(cards.length, 1);
    assert.equal(cards[0].front, "Hola");
    assert.equal(cards[0].back, "Hello");
    assert.equal(cards[0].status, "new");
    assert.ok(cards[0].id, "card should get an id");
  });

  test("trims the front and back text", () => {
    createCard(dom, "  Gracias  ", "  Thanks  ");

    const card = savedDecks(dom)[0].cards[0];
    assert.equal(card.front, "Gracias");
    assert.equal(card.back, "Thanks");
  });

  test("rejects a card with an empty front", () => {
    createCard(dom, "", "Hello");

    assert.deepEqual(savedDecks(dom)[0].cards, []);
    assert.equal(
      dom.window.document.getElementById("card-error").textContent,
      "Both sides must contain between 1 and 1000 characters.",
    );
  });

  test("rejects a card whose front is longer than 1000 characters", () => {
    createCard(dom, "x".repeat(1001), "Hello");
    assert.deepEqual(savedDecks(dom)[0].cards, []);
  });

  test("accepts a card with exactly 1000 characters on each side", () => {
    createCard(dom, "x".repeat(1000), "y".repeat(1000));
    assert.equal(savedDecks(dom)[0].cards.length, 1);
  });

  test("rejects a card with an empty back", () => {
    createCard(dom, "Hola", "   ");
    assert.deepEqual(savedDecks(dom)[0].cards, []);
  });

  test("adds cards in order, each with its own id, and clears the form", () => {
    createCard(dom, "One", "1");
    createCard(dom, "Two", "2");

    const cards = savedDecks(dom)[0].cards;
    assert.deepEqual(
      cards.map((c) => c.front),
      ["One", "Two"],
    );
    assert.notEqual(cards[0].id, cards[1].id);
    assert.equal(dom.window.document.getElementById("card-front").value, "");
    assert.equal(dom.window.document.getElementById("card-back").value, "");
  });
});
