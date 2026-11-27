import { parse } from "yaml";
import { BlogContentError } from "./errors.ts";

export type Inline =
  | { type: "text"; text: string }
  | { type: "strong"; text: string }
  | { type: "em"; text: string }
  | { type: "link"; text: string; href: string };

export type HeadingBlock = { type: "heading"; level: 2 | 3; inlines: Inline[] };

export type Block =
  | HeadingBlock
  | { type: "paragraph"; inlines: Inline[] }
  | { type: "list"; ordered: boolean; items: Inline[][] }
  | { type: "quote"; inlines: Inline[] }
  | { type: "image"; file: string; alt: string };

const FRONTMATTER = /^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)([\s\S]*)$/;

export function splitFrontmatter(source: string): { data: unknown; body: string } {
  const text = source.replace(/^﻿/, "").replace(/\r\n?/g, "\n");
  const match = FRONTMATTER.exec(text);
  if (!match) {
    throw new BlogContentError(
      "en-tête manquant : le fichier doit commencer par une ligne --- et en contenir une seconde après l'en-tête",
    );
  }
  try {
    return { data: parse(match[1]), body: match[2] };
  } catch (error) {
    const reason = error instanceof Error ? error.message.split("\n")[0] : String(error);
    throw new BlogContentError(`en-tête illisible (YAML invalide) : ${reason}`);
  }
}

// Links: absolute http(s), mailto, or an internal path. Anything else (javascript:, data:,
// protocol-relative //host) is refused.
const SAFE_HREF = /^(https?:\/\/\S+|mailto:\S+|\/(?!\/)\S*)$/i;

// A link address may hold one level of parentheses (".../Vosges_(massif)"). An italic star
// pair must not touch a letter or digit on the outside, so "10*2 et 3*4" stays plain text.
const INLINE_TOKEN =
  /\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)|\*\*(?!\s)([^*]+?)(?<!\s)\*\*|(?<![\p{L}\p{N}*])\*(?!\s)([^*]+?)(?<!\s)\*(?![\p{L}\p{N}*])/gu;

export function parseInline(text: string): Inline[] {
  const inlines: Inline[] = [];
  let cursor = 0;
  for (const match of text.matchAll(INLINE_TOKEN)) {
    const start = match.index ?? 0;
    if (start > cursor) inlines.push({ type: "text", text: text.slice(cursor, start) });
    if (match[1] !== undefined) {
      const href = match[2];
      if (!SAFE_HREF.test(href)) {
        throw new BlogContentError(
          `lien refusé « ${href} » : seules les adresses https://, http://, mailto: et les chemins du site (/...) sont admis`,
        );
      }
      inlines.push({ type: "link", text: match[1], href });
    } else if (match[3] !== undefined) {
      inlines.push({ type: "strong", text: match[3] });
    } else {
      inlines.push({ type: "em", text: match[4] });
    }
    cursor = start + match[0].length;
  }
  if (cursor < text.length) inlines.push({ type: "text", text: text.slice(cursor) });
  return inlines;
}

const HTML_TAG = /<[a-zA-Z!/?]/;
const HEADING = /^(#{1,6})\s+(.+?)\s*$/;
const IMAGE = /^!\[([^\]]*)\]\(([^)\s]+)\)\s*$/;
const BULLET = /^[-*]\s+(.*)$/;
const NUMBERED = /^\d+\.\s+(.*)$/;
const QUOTE = /^>\s?(.*)$/;
const IMAGE_FILE = /^[A-Za-z0-9._-]+\.(jpe?g|png|webp|avif)$/i;

function startsAnotherBlock(line: string): boolean {
  return (
    HEADING.test(line) ||
    IMAGE.test(line) ||
    BULLET.test(line) ||
    NUMBERED.test(line) ||
    QUOTE.test(line)
  );
}

export function parseBody(body: string): Block[] {
  if (HTML_TAG.test(body)) {
    const sample = body.slice(body.search(HTML_TAG), body.search(HTML_TAG) + 30).split("\n")[0];
    throw new BlogContentError(`HTML interdit dans le texte (vers « ${sample} »)`);
  }

  const lines = body.replace(/\r\n?/g, "\n").split("\n");
  const blocks: Block[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (line.trim() === "") {
      index += 1;
      continue;
    }

    const heading = HEADING.exec(line);
    if (heading) {
      const level = heading[1].length;
      if (level === 1) {
        throw new BlogContentError(
          `titre de niveau 1 interdit (« ${heading[2]} ») : le titre de la page vient de l'en-tête, utilisez ## ou ###`,
        );
      }
      if (level > 3) {
        throw new BlogContentError(`titre de niveau ${level} non pris en charge (« ${heading[2]} ») : utilisez ## ou ###`);
      }
      blocks.push({ type: "heading", level: level as 2 | 3, inlines: parseInline(heading[2]) });
      index += 1;
      continue;
    }

    const image = IMAGE.exec(line);
    if (image) {
      const alt = image[1].trim();
      const file = image[2];
      if (alt === "") {
        throw new BlogContentError(`texte alternatif (alt) obligatoire pour l'image « ${file} »`);
      }
      if (!IMAGE_FILE.test(file)) {
        throw new BlogContentError(
          `image « ${file} » : nom de fichier simple attendu, sans dossier (jpg, png, webp ou avif)`,
        );
      }
      blocks.push({ type: "image", file, alt });
      index += 1;
      continue;
    }

    const isBullet = BULLET.test(line);
    const isNumbered = NUMBERED.test(line);
    if (isBullet || isNumbered) {
      const pattern = isBullet ? BULLET : NUMBERED;
      const items: Inline[][] = [];
      while (index < lines.length) {
        const item = pattern.exec(lines[index]);
        if (!item) break;
        items.push(parseInline(item[1]));
        index += 1;
      }
      blocks.push({ type: "list", ordered: isNumbered, items });
      continue;
    }

    if (QUOTE.test(line)) {
      const parts: string[] = [];
      while (index < lines.length) {
        const part = QUOTE.exec(lines[index]);
        if (!part) break;
        parts.push(part[1].trim());
        index += 1;
      }
      blocks.push({ type: "quote", inlines: parseInline(parts.join(" ").trim()) });
      continue;
    }

    const paragraph: string[] = [];
    while (index < lines.length && lines[index].trim() !== "" && !startsAnotherBlock(lines[index])) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push({ type: "paragraph", inlines: parseInline(paragraph.join(" ")) });
  }

  return blocks;
}