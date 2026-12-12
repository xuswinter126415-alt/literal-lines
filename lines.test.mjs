import test from 'node:test';
import assert from 'node:assert/strict';
import {findLines} from './lines.mjs';
import strip from './vendor/strip-bom.mjs';
import escape from './vendor/escape-string-regexp.mjs';

test('leading BOM', () => assert.equal(strip('\uFEFFUnicorn\n'), 'Unicorn\n'));
test('internal BOM', () => assert.equal(strip('a\uFEFFb'), 'a\uFEFFb'));
test('metacharacters', () => assert.equal(escape('\\ ^ $ * + ? . ( ) | { } [ ]'), '\\\\ \\^ \\$ \\* \\+ \\? \\. \\( \\) \\| \\{ \\} \\[ \\]'));
test('hyphen', () => assert.equal(escape('foo - bar'), 'foo \\x2d bar'));
test('Unicode pattern', () => assert.match('-', new RegExp(escape('-'), 'u')));
test('BOM, mixed endings and literal matches', () => assert.deepEqual(
  findLines('\uFEFF中文 C++\r\nC\n\rC++', 'C++'), ['1: 中文 C++', '4: C++']));
test('no wildcard', () => assert.deepEqual(findLines('axb', 'a.b'), []));
test('empty term', () => assert.throws(() => findLines('a', '')));
test('multiline term', () => assert.throws(() => findLines('a', 'a\n')));
