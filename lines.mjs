import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import stripBom from './vendor/strip-bom.mjs';
import escape from './vendor/escape-string-regexp.mjs';

export function findLines(text, term) {
  if (!term || /[\r\n]/.test(term)) throw new Error('Expected a non-empty, single-line search term');
  const pattern = new RegExp(escape(term), 'u');
  return stripBom(text).split(/\r\n?|\n/).flatMap((line, i) =>
    pattern.test(line) ? [(i + 1) + ': ' + line] : []);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 4) throw new Error('Usage: node lines.mjs TERM FILE');
    const rows = findLines(readFileSync(process.argv[3], 'utf8'), process.argv[2]);
    if (rows.length) console.log(rows.join('\n'));
    else process.exitCode = 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
