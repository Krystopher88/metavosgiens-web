import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDate, imageMimeType } from "../lib/blog/format.ts";

test("formatDate écrit une date en français", () => {
  assert.equal(formatDate("2026-12-15"), "15 décembre 2026");
});

test("imageMimeType se déduit de l'extension", () => {
  assert.equal(imageMimeType("a.png"), "image/png");
  assert.equal(imageMimeType("a.JPG"), "image/jpeg");
  assert.equal(imageMimeType("a.webp"), "image/webp");
  assert.equal(imageMimeType("a.avif"), "image/avif");
});