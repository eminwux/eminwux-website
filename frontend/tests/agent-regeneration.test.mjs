// Exercise the normal build after an actual source edit, restoring the tested
// production artifact even if the rebuild or assertion fails.
import { readFileSync, writeFileSync, renameSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const source = 'src/content/blog/chroot-false-root.md';
const original = readFileSync(source, 'utf8');
const marker = 'Regeneration verification sentence for the article.';
renameSync('dist', 'dist-agent-test-backup');
try {
  writeFileSync(source, original.replace('## Summary', `## Summary\n\n${marker}`));
  execFileSync('yarn', ['build'], { stdio: 'inherit' });
  const full = readFileSync('dist/llms-full.txt', 'utf8');
  assert.ok(full.includes(marker), 'source change did not reach llms-full.txt');
} finally {
  writeFileSync(source, original);
  rmSync('dist', { recursive: true, force: true });
  renameSync('dist-agent-test-backup', 'dist');
}
