import { test } from "node:test";
import assert from "node:assert/strict";
import type { Article } from "../lib/blog/articles.ts";
import { blogPostingJsonLd } from "../lib/blog/json-ld.ts";

const SITE = "https://metavosgiens.com";

const article: Article = {
  slug: "mon-article",
  title: "Un titre",
  description: "Une description.",
  domain: "automatisation",
  template: "a-quoi-ca-sert",
  publishedAt: "2026-12-01",
  draft: false,
  images: {},
  blocks: [],
};

test("dateModified retombe sur la date de publication sans updatedAt", () => {
  assert.equal(blogPostingJsonLd(article, SITE).dateModified, "2026-12-01");
  assert.equal(blogPostingJsonLd({ ...article, updatedAt: "2026-12-10" }, SITE).dateModified, "2026-12-10");
});

test("l'auteur et l'éditeur pointent vers les @id déclarés dans le layout", () => {
  const data = blogPostingJsonLd(article, SITE);
  assert.deepEqual(data.author, { "@id": "https://metavosgiens.com/#person" });
  assert.deepEqual(data.publisher, { "@id": "https://metavosgiens.com/#organization" });
  assert.equal(data["@type"], "BlogPosting");
  assert.equal(data.headline, "Un titre");
  assert.equal(data.mainEntityOfPage, "https://metavosgiens.com/blog/mon-article");
});

test("l'image est absente sans couverture et absolue avec une couverture", () => {
  assert.equal("image" in blogPostingJsonLd(article, SITE), false);
  const withCover = blogPostingJsonLd(
    { ...article, cover: { src: "/blog/mon-article/couverture.jpg", alt: "x", width: 10, height: 10 } },
    SITE,
  );
  assert.equal(withCover.image, "https://metavosgiens.com/blog/mon-article/couverture.jpg");
});