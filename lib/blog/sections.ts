import type { Block, HeadingBlock } from "./markdown.ts";

export type Section = { heading: HeadingBlock; blocks: Block[] };

// Splits an article body on its level-2 headings. Level-3 headings stay inside their section.
export function splitSections(blocks: Block[]): { intro: Block[]; sections: Section[] } {
  const intro: Block[] = [];
  const sections: Section[] = [];
  for (const block of blocks) {
    if (block.type === "heading" && block.level === 2) {
      sections.push({ heading: block, blocks: [] });
    } else if (sections.length === 0) {
      intro.push(block);
    } else {
      sections[sections.length - 1].blocks.push(block);
    }
  }
  return { intro, sections };
}