// 초등 문항 색인 검사: node --test science-lab/textbook/ix-elem.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { problems } from './ix-elem.mjs';
const dir = new URL('../data/textbook/', import.meta.url);
for (const f of fs.readdirSync(dir).filter(f => /^s[0-9]+-u[0-9]+\.js$/.test(f))) {
  const id = f.slice(0, -3), { book } = await import(new URL(f, dir));
  if (book.topics) test(`${id} 문항 색인`, () => assert.deepEqual(problems(id, book), []));
}
