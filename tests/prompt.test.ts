import assert from "node:assert/strict";
import { test } from "node:test";
import { buildGenerationPrompt } from "../lib/flashcard/prompt";
import { OPENROUTER_FREE_MODEL, isOpenRouterConfigured } from "../lib/openrouter/config";

test("buildGenerationPrompt replaces {{word}}", () => {
  const result = buildGenerationPrompt("Define {{word}} clearly.", "abolish");
  assert.equal(result, "Define abolish clearly.");
});

test("buildGenerationPrompt appends the word when no placeholder exists", () => {
  const result = buildGenerationPrompt("You are a teacher.", "jump-verb");
  assert.match(result, /You are a teacher\./);
  assert.match(result, /Word: jump-verb/);
});

test("OPENROUTER_FREE_MODEL uses the free models router", () => {
  assert.equal(OPENROUTER_FREE_MODEL, "openrouter/free");
});

test("isOpenRouterConfigured is false without env key", () => {
  const key = process.env.OPENROUTER_API_KEY;
  delete process.env.OPENROUTER_API_KEY;
  assert.equal(isOpenRouterConfigured(), false);
  if (key) process.env.OPENROUTER_API_KEY = key;
});
