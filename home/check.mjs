import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const lines=p=>readFileSync('/data/'+p,'utf8').trim().split(/\r?\n/);
const csv=p=>{
  const [header,...rows]=lines(p);
  const cols=header.split(',');
  return rows.map(r=>{const v=r.split(',');assert.equal(v.length,cols.length);
    return Object.fromEntries(cols.map((c,i)=>[c,v[i]]));});
};
const dock=lines('dock-ops/inbox.jsonl').map(s=>JSON.parse(s));
const bills=lines('supply-desk/invoices.jsonl').map(s=>JSON.parse(s));
const jobs=csv('dock-ops/schedule.csv'),orders=csv('supply-desk/purchase-orders.csv'),received=csv('supply-desk/receipts.csv');
const unique=(rows,k)=>new Set(rows.map(r=>r[k])).size;
for(const [a,key,n] of [[jobs,'work_order',12],[orders,'po',12],[received,'receipt',15],[dock,'delivery',24],[bills,'delivery',18]]) {
  assert.equal(a.length,n);assert.equal(unique(a,key),n);assert(a.every(r=>r[key]));
}
assert.equal(unique(dock,'message_id'),22);
assert(received.every(r=>orders.some(o=>o.po===r.po)));
assert(bills.every(b=>Number.isInteger(b.total_cents)&&Number.isInteger(b.unit_cents)));
assert(dock.every(m=>m.text && Number.isFinite(Date.parse(m.received))));
console.log('PASS: 12 jobs / 24 deliveries / 22 messages; 12 POs / 15 receipts / 18 invoices delivered.');
