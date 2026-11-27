import { test } from "node:test";
import assert from "node:assert/strict";
import { parseBody } from "../lib/blog/markdown.ts";
import { splitSections } from "../lib/blog/sections.ts";

test("le texte avant le premier ## est l'introduction", () => {
  const { intro, sections } = splitSections(parseBody("Introduction.\n\n## A\n\nTexte A\n\n## B\n\nTexte B"));
  assert.equal(intro.length, 1);
  assert.equal(sections.length, 2);
  assert.equal(sections[0].blocks.length, 1);
  assert.equal(sections[1].blocks.length, 1);
});

test("un ### reste dans la section de son ##", () => {
  const { sections } = splitSections(parseBody("## A\n\n### Détail\n\nTexte\n\n## B"));
  assert.equal(sections.length, 2);
  assert.deepEqual(
    sections[0].blocks.map((block) => block.type),
    ["heading", "paragraph"],
  );
  assert.equal(sections[1].blocks.length, 0);
});

test("un texte sans ## n'a aucune section", () => {
  const { intro, sections } = splitSections(parseBody("Juste un paragraphe."));
  assert.equal(intro.length, 1);
  assert.deepEqual(sections, []);
});