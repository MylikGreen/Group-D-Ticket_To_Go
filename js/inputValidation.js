
/* global module */


// Centralized validation for user-generated content.

function validateTextInput(value, maxLength) {
  if (typeof value !== "string") {
    return false;
  }

  if (!Number.isInteger(maxLength) || maxLength <= 0) {
    return false;
  }

  if (value.trim().length === 0) {
    return false;
  }

  if (value.length > maxLength) {
    return false;
  }

  return true;
}

function validateDeckName(name) {
  return validateTextInput(name, 60);
}

function validateFlashcard(front, back) {
  return (
    validateTextInput(front, 1000) &&
    validateTextInput(back, 1000)
  );
}

// Export functions for automated testing.
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    validateTextInput,
    validateDeckName,
    validateFlashcard,
  };
}
