import assert from 'node:assert/strict';
import { test } from 'node:test';
import { describe, duplicates, parseCsv, summarize, toCsv, toDate, toNumber } from '../src/data.js';

test('quotes, separators, line breaks and uneven rows', () => {
  const { headers, rows } = parseCsv('\uFEFFname;note;name\r\n"a;b";"say ""hi""\nthere";1\r\nx\r\n\r\n');
  assert.deepEqual(headers, ['name', 'note', 'name (3)']);
  assert.deepEqual(rows, [['a;b', 'say "hi"\nthere', '1'], ['x', '', '']]);
  assert.throws(() => parseCsv('only,headers\n'));
});
test('numbers and dates', () => {
  assert.deepEqual(['1 234,5', '-3.2', '0', '0.5'].map(toNumber), [1234.5, -3.2, 0, 0.5]);
  assert.ok(['0550', '', '1,234.5', 'abc'].every((v) => Number.isNaN(toNumber(v))));
  assert.deepEqual(['2026-02-28', '28/02/2026', '2026-02-30', '2026'].map(toDate), ['2026-02-28', '2026-02-28', '', '']);
});
test('statistics and groups', () => {
  const data = parseCsv('city,day,n\na,2026-01-05,1\nb,2026-02-01,10\na,2026-01-09,4\na,2026-01-09,\na,2026-01-09,4');
  const [, day, n] = describe(data);
  assert.deepEqual([n.type, n.missing, n.min, n.median, n.mean, n.max, day.type], ['number', 1, 1, 4, 4.75, 10, 'date']);
  assert.equal(duplicates(data.rows), 1);
  assert.deepEqual(summarize(data.rows, 0, 2, 'sum'), [{ key: 'b', value: 10 }, { key: 'a', value: 9 }]);
  assert.deepEqual(summarize(data.rows, 1, 2, 'mean', true), [{ key: '2026-01', value: 3 }, { key: '2026-02', value: 10 }]);
});
test('export survives a round trip and blocks formulas', () => {
  const rows = [['a,"b"\nc', '-5'], ['=1+1', '-x']];
  assert.deepEqual(parseCsv(toCsv(['x', 'y'], rows)).rows, [rows[0], ["'=1+1", "'-x"]]);
});
