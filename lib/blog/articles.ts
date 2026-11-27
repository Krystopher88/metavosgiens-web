import fs from "node:fs";
import path from "node:path";
import { BlogContentError } from "./errors.ts";
import type { DomainId } from "./domains.ts";
import { parseBody, splitFrontmatter, type Block } from "./markdown.ts";
import { parseFrontmatter, type TemplateId } from "./schema.ts";

export type ArticleImage = { src: string; alt: string; width: number; height: number };

export type Article = {
  slug: string;
  title: string;
  description: string;
  domain: DomainId;
  template: TemplateId;
  publishedAt: string;
  updatedAt?: string;
  draft: boolean;
  cover?: ArticleImage;
  images: Record<string, ArticleImage>;
  blocks: Block[];
};

export type LoadOptions = { contentDir: string; publicDir: string; showDrafts: boolean };

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function isDraft(data: unknown): boolean {
  return typeof data === "object" && data !== null && (data as { draft?: unknown }).draft === true;
}

function loadOne(file: string, options: LoadOptions): Article | null {
  const slug = file.slice(0, -".md".length);
  if (!SLUG.test(slug)) {
    throw new BlogContentError(
      "slug invalide : le nom du fichier ne doit contenir que des minuscules, des chiffres et des tirets",
    );
  }

  const { data, body } = splitFrontmatter(fs.readFileSync(path.join(options.contentDir, file), "utf8"));
  if (isDraft(data) && !options.showDrafts) return null;

  const frontmatter = parseFrontmatter(data);
  const blocks = parseBody(body);

  const images: Record<string, ArticleImage> = {};
  for (const entry of frontmatter.images) {
    const onDisk = path.join(options.publicDir, "blog", slug, entry.file);
    if (!fs.existsSync(onDisk)) {
      throw new BlogContentError(`image absente du disque : public/blog/${slug}/${entry.file}`);
    }
    images[entry.file] = {
      src: `/blog/${slug}/${entry.file}`,
      alt: entry.alt ?? "",
      width: entry.width,
      height: entry.height,
    };
  }

  for (const block of blocks) {
    if (block.type === "image" && !(block.file in images)) {
      throw new BlogContentError(
        `l'image « ${block.file} » est utilisée dans le texte mais n'est pas déclarée dans images (source, licence, auteur, dimensions)`,
      );
    }
  }

  return {
    slug,
    title: frontmatter.title,
    description: frontmatter.description,
    domain: frontmatter.domain,
    template: frontmatter.template,
    publishedAt: frontmatter.publishedAt,
    updatedAt: frontmatter.updatedAt,
    draft: frontmatter.draft,
    cover: frontmatter.cover === undefined ? undefined : images[frontmatter.cover],
    images,
    blocks,
  };
}

// Reads every article of `contentDir`, newest first. A draft is skipped without being validated
// unless `showDrafts` is set. Any invalid article throws a BlogContentError that starts with
// the file name, so that a bad article fails the build instead of being published half-way.
export function loadArticles(options: LoadOptions): Article[] {
  if (!fs.existsSync(options.contentDir)) return [];

  const articles: Article[] = [];
  for (const file of fs.readdirSync(options.contentDir).sort()) {
    if (!file.endsWith(".md")) continue;
    try {
      const article = loadOne(file, options);
      if (article) articles.push(article);
    } catch (error) {
      if (error instanceof BlogContentError) {
        throw new BlogContentError(`${file} : ${error.message}`);
      }
      throw error;
    }
  }

  return articles.sort(
    (a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug),
  );
}

// BLOG_SHOW_DRAFTS=1 is only ever set on a local test build. The production image does not
// even contain the example articles (see .dockerignore).
export function getArticles(): Article[] {
  return loadArticles({
    contentDir: path.join(process.cwd(), "content", "blog"),
    publicDir: path.join(process.cwd(), "public"),
    showDrafts: process.env.BLOG_SHOW_DRAFTS === "1",
  });
}

export function getArticle(slug: string): Article | undefined {
  return getArticles().find((article) => article.slug === slug);
}

export function hasPublishedArticles(): boolean {
  return getArticles().length > 0;
}