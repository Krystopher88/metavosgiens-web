import { readFileSync } from "fs";
import { resolve } from "path";
import { test } from "node:test";
import assert from "node:assert/strict";

function matchesDockerignore(pattern: string, filepath: string): boolean {
  // Simple glob matching for dockerignore patterns
  // ** matches any number of directories (including zero)
  // * matches any characters except /
  // Convert to regex carefully: ** before / or at end can match zero directories
  let regexPattern = pattern
    .replace(/\./g, "\\.")
    .replace(/\*\*\/\*/g, "(?:.*/)?[^/]*")  // **/* matches zero or more dirs then filename
    .replace(/\*\*/g, ".*")                  // ** alone matches anything including /
    .replace(/\*/g, "[^/]*");                // * matches anything except /

  // Handle **/*.md pattern - ** can match zero directories
  regexPattern = regexPattern.replace(/\(\?:\.\*\/\)\?\[\^\/\]\*\\\.md$/, "(?:.*/)?[^/]*\\.md$");
  // Handle **/*.md at end more generally
  regexPattern = regexPattern.replace(/\(\?:\.\*\/\)\?\[\^\/\]\*/g, "(?:.*/)?[^/]*");

  return new RegExp(`^${regexPattern}$`).test(filepath);
}

function isExcludedByDockerignore(dockerignorePath: string, filepath: string): boolean {
  const content = readFileSync(dockerignorePath, "utf8");
  const lines = content.split("\n").filter((line) => line.trim() && !line.startsWith("#"));

  let excluded = false;
  for (const line of lines) {
    const negate = line.startsWith("!");
    const pattern = negate ? line.slice(1) : line;
    if (matchesDockerignore(pattern, filepath)) {
      excluded = !negate;
    }
  }
  return excluded;
}

test(".dockerignore excludes .md files but includes content/blog/**/*.md", () => {
  const dockerignorePath = resolve(process.cwd(), ".dockerignore");

  // Check that the exception rule exists in the file
  const content = readFileSync(dockerignorePath, "utf8");
  assert.ok(content.includes("!content/blog/**/*.md"), "Exception rule for content/blog/**/*.md not found");

  // Test files
  const testFiles = [
    { path: "content/blog/exemple-article.md", shouldBeExcluded: false },
    { path: "content/blog/subfolder/another.md", shouldBeExcluded: false },
    { path: "docs/some-doc.md", shouldBeExcluded: true },
    { path: "README.md", shouldBeExcluded: true },
  ];

  for (const { path, shouldBeExcluded } of testFiles) {
    const excluded = isExcludedByDockerignore(dockerignorePath, path);
    assert.strictEqual(excluded, shouldBeExcluded, `${path} exclusion status mismatch`);
  }
});