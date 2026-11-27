import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

// Docker applies the .dockerignore rules in order: the last rule that matches a path wins.
const rules = fs
  .readFileSync(new URL("../.dockerignore", import.meta.url), "utf8")
  .split("\n")
  .map((line) => line.trim())
  .filter((line) => line !== "" && !line.startsWith("#"));

function toRegExp(pattern: string): RegExp {
  const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
  const source = escaped.replace(/\*\*\/|\*\*|\*/g, (token) =>
    token === "**/" ? "(?:.*/)?" : token === "**" ? ".*" : "[^/]*",
  );
  return new RegExp(`^${source}(?:/.*)?$`);
}

function isIgnored(file: string): boolean {
  let ignored = false;
  for (const rule of rules) {
    const negated = rule.startsWith("!");
    if (toRegExp(negated ? rule.slice(1) : rule).test(file)) ignored = !negated;
  }
  return ignored;
}

test("un article publié entre dans l'image Docker, malgré l'exclusion de tous les .md", () => {
  assert.equal(isIgnored("content/blog/mon-article.md"), false);
});

test("les articles d'essai et leurs images restent hors de l'image Docker", () => {
  assert.equal(isIgnored("content/blog/exemple-a-quoi-ca-sert.md"), true);
  assert.equal(isIgnored("public/blog/exemple-a-quoi-ca-sert/couverture.png"), true);
});

test("les images d'un vrai article entrent dans l'image Docker", () => {
  assert.equal(isIgnored("public/blog/mon-article/couverture.jpg"), false);
});

test("les autres fichiers Markdown restent exclus", () => {
  assert.equal(isIgnored("docs/PRD.md"), true);
  assert.equal(isIgnored("README.md"), true);
});
