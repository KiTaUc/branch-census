import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('создаёт отчёт по локальной Git-ветке', () => {
  const repo = mkdtempSync(join(tmpdir(), 'branch-census-'));
  execFileSync('git', ['init', '-b', 'main', repo]);
  execFileSync('git', ['-C', repo, 'config', 'user.name', 'Test User']);
  execFileSync('git', ['-C', repo, 'config', 'user.email', 'test@example.test']);
  writeFileSync(join(repo, 'README.md'), 'fixture\n');
  execFileSync('git', ['-C', repo, 'add', '.']);
  execFileSync('git', ['-C', repo, 'commit', '-m', 'fixture']);
  const out = execFileSync(process.execPath, ['src/index.mjs', repo], { encoding: 'utf8' });
  assert.match(out, /main/);
});
