/* global module, addSearch */
/* eslint-env node */
// Standalone bounds-checked search helpers (CWE-125 hardening)
// Designed to live in js/searchBounds.js alongside js/addSearch.js

const DEFAULT_MAX_QUERY_LENGTH = 255;
const DEFAULT_PAGE_LIMIT = 50;
const MAX_PAGE_LIMIT = 100;

/**
 * Validates that a search query is a non-empty string within safe length bounds.
 */
function isValidSearchQuery(query, maxLength = DEFAULT_MAX_QUERY_LENGTH) {
  if (typeof addSearch === "function") {
    return addSearch(query);
  }
  if (query === null || query === undefined || typeof query !== "string") {
    return false;
  }
  if (!query.trim()) {
    return false;
  }
  if (query.length > maxLength) {
    return false;
  }
  return true;
}

/**
 * Safely reads an element from a list by index with explicit bounds checks
 * to prevent out-of-bounds reads (CWE-125).
 */
function safeReadAt(items, index) {
  if (!Array.isArray(items) || !Number.isInteger(index)) {
    return null;
  }
  if (index < 0 || index >= items.length) {
    return null;
  }
  return items[index];
}

/**
 * Normalizes and clamps pagination parameters (offset, limit) so they never
 * fall below 0 or exceed safe upper limits.
 */
function clampPagination(offset = 0, limit = DEFAULT_PAGE_LIMIT, maxLimit = MAX_PAGE_LIMIT) {
  const safeMax = Number.isInteger(maxLimit) && maxLimit > 0 ? maxLimit : MAX_PAGE_LIMIT;
  const safeLimit =
    Number.isInteger(limit) && limit > 0 ? Math.min(limit, safeMax) : safeMax;
  const safeOffset =
    Number.isInteger(offset) && offset >= 0 ? offset : 0;

  return { offset: safeOffset, limit: safeLimit };
}

/**
 * Safely slices a result list with clamped offset and limit bounds
 * to prevent out-of-bounds indexing/reads (CWE-125).
 */
function safeSliceResults(items, offset = 0, limit = DEFAULT_PAGE_LIMIT, maxLimit = MAX_PAGE_LIMIT) {
  if (!Array.isArray(items) || items.length === 0) {
    return [];
  }

  const clamped = clampPagination(offset, limit, maxLimit);
  const safeOffset = Math.min(clamped.offset, items.length);
  const end = Math.min(safeOffset + clamped.limit, items.length);

  if (safeOffset >= end) {
    return [];
  }
  return items.slice(safeOffset, end);
}

/**
 * Filters an array of decks, flashcards, or strings safely using bounds-checked
 * element access and pagination slicing.
 */
function boundedSearch(items, query, options = {}) {
  if (!Array.isArray(items) || !isValidSearchQuery(query)) {
    return [];
  }

  const cleanQuery = query.toLowerCase().trim();
  const offset = options.offset ?? 0;
  const limit = options.limit ?? DEFAULT_PAGE_LIMIT;
  const maxLimit = options.maxLimit ?? MAX_PAGE_LIMIT;
  const matches = [];

  for (let i = 0; i < items.length; i++) {
    const item = safeReadAt(items, i);
    if (item === null || item === undefined) continue;

    const text =
      typeof item === "string"
        ? item
        : [item.title, item.name, item.front, item.back, item.text]
            .filter((v) => typeof v === "string")
            .join(" ");

    if (text.toLowerCase().includes(cleanQuery)) {
      matches.push(item);
    }
  }

  return safeSliceResults(matches, offset, limit, maxLimit);
}

// Browser integration: attach bounds-checked filtering to library cards if present
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.querySelector(".nav-search input");
    if (searchInput) {
      searchInput.maxLength = DEFAULT_MAX_QUERY_LENGTH;
    }

    const cards = Array.from(document.querySelectorAll(".library-card"));
    if (cards.length === 0) return;

    const urlParams = new URLSearchParams(window.location.search);
    const initialQuery = urlParams.get("q");
    if (initialQuery !== null && !isValidSearchQuery(initialQuery)) {
      for (let i = 0; i < cards.length; i++) {
        const card = safeReadAt(cards, i);
        if (card) card.style.display = "none";
      }
    }
  });
}

// Universal export for Node.js test runners (e.g., searchBounds.test.js)
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    isValidSearchQuery,
    safeReadAt,
    clampPagination,
    safeSliceResults,
    boundedSearch,
  };
}