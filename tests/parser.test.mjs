import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const code=readFileSync(new URL('../src/index.html',import.meta.url),'utf8');
const start=code.indexOf('function cleanOCR('),end=code.indexOf('function draftValues(');
assert(start>=0&&end>start);
const parse=vm.runInNewContext(code.slice(start,end)+';parseOCR',{cents:v=>Math.round(+v*100),validMoney:v=>Number.isSafeInteger(v)&&v>=0&&v<=100000000});
test('uses actual total, not subtotal or cash tendered',()=>{
 const p=parse('EXAMPLE STORE\n2026-12-18\nSUBTOTAL 25.00\nTAX 3.25\nTOTAL 28.25\nCASH 30.00\nCHANGE 1.75');
 assert.equal(p.amount,2825);assert.equal(p.date,'2026-12-18');assert.equal(p.vendor,'EXAMPLE STORE');
});
test('ambiguous date is not guessed',()=>{assert.equal(parse('EXAMPLE STORE\n01/02/26\nTOTAL 10.00').date,'')});
test('conflicting totals are not guessed',()=>{assert.equal(parse('TOTAL 10.00\nTOTAL 12.00').amount,null)});
test('missing total is not replaced with tendered amount',()=>{assert.equal(parse('SUBTOTAL 20.00\nCASH 30.00').amount,null)});
test('decimal misread is flagged',()=>{const p=parse('TOTAL 25:71');assert.equal(p.amount,2571);assert(p.warnings.length)});
