import { z } from "zod";
import { DOMAIN_IDS } from "./domains.ts";
import { BlogContentError } from "./errors.ts";

export const TEMPLATE_IDS = ["a-quoi-ca-sert", "ou-l-utiliser", "par-ou-commencer"] as const;
export type TemplateId = (typeof TEMPLATE_IDS)[number];
export const DEFAULT_TEMPLATE: TemplateId = "a-quoi-ca-sert";

const dateString = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "doit être au format AAAA-MM-JJ")
  .refine((value) => {
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }, "date inexistante");

const requiredText = z.string().trim().min(1, "obligatoire");

const imageEntrySchema = z
  .object({
    file: z
      .string()
      .regex(
        /^[A-Za-z0-9._-]+\.(jpe?g|png|webp|avif)$/i,
        "nom de fichier simple attendu, sans dossier (jpg, png, webp ou avif)",
      ),
    alt: requiredText.optional(),
    source: requiredText,
    sourceUrl: z.string().regex(/^https:\/\/\S+$/, "doit commencer par https://"),
    licence: requiredText,
    author: requiredText,
    width: z.number().int().positive(),
    height: z.number().int().positive(),
  })
  .strict();

// `.strict()` on purpose: a misspelled key (for example `draf: true`) must fail loudly instead
// of silently publishing a draft.
const frontmatterSchema = z
  .object({
    title: requiredText,
    description: requiredText.max(160, "160 caractères au maximum"),
    domain: z.enum(DOMAIN_IDS),
    template: z
      .string()
      .optional()
      .transform((value): TemplateId =>
        value !== undefined && (TEMPLATE_IDS as readonly string[]).includes(value)
          ? (value as TemplateId)
          : DEFAULT_TEMPLATE,
      ),
    publishedAt: dateString,
    updatedAt: dateString.optional(),
    draft: z.boolean().default(false),
    cover: z.string().optional(),
    images: z.array(imageEntrySchema).default([]),
  })
  .strict()
  .superRefine((value, context) => {
    if (value.cover === undefined) return;
    const entry = value.images.find((image) => image.file === value.cover);
    if (!entry) {
      context.addIssue({
        code: "custom",
        path: ["cover"],
        message: `le fichier « ${value.cover} » doit aussi être déclaré dans images`,
      });
    } else if (!entry.alt) {
      context.addIssue({
        code: "custom",
        path: ["cover"],
        message: `l'image de couverture « ${value.cover} » a besoin d'un texte alternatif (alt) dans images`,
      });
    }
  });

export type ImageEntry = z.output<typeof imageEntrySchema>;
export type ArticleFrontmatter = z.output<typeof frontmatterSchema>;

export function parseFrontmatter(raw: unknown): ArticleFrontmatter {
  const result = frontmatterSchema.safeParse(raw);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join(".") || "en-tête"} : ${issue.message}`)
      .join(" ; ");
    throw new BlogContentError(details);
  }
  return result.data;
}