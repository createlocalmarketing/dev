import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Script} from 'node:vm';
const read = path => readFileSync(new URL(path, import.meta.url),'utf8');
const {stages,start}=JSON.parse(read('workflow.json'));
const names=new Set(stages.map(s=>s.id));
assert.equal(names.size,30);
assert.equal(stages.length,30);
assert.equal(stages.flatMap(s=>s.steps).length,169);
assert(names.has(start));
for(const [i,s] of stages.entries()){
 assert.equal(s.index,i+1);
 assert(s.title && s.summary && s.owner && s.steps.length && s.result);
 assert(/^[a-z]+$/.test(s.id));
 for (const [j,t] of s.steps.entries()){
  assert.equal(t.id,s.id+'/'+(j+1));
  assert(t.title && t.body && t.how.length>40 && t.proof.length>12,t.id);
 }
 for(const dest of s.next)assert(names.has(dest.id),dest.id);
}
const seen=new Set([start]);
for(const _ of stages)for(const s of stages)if(seen.has(s.id))for(const e of s.next)seen.add(e.id);
assert.deepEqual(seen,names);
new Script(read('app.js'));
new Script(read('review-demo.js'));
assert(read('index.html').includes('review-demo.js'));
const app=['app.js','index.html','workflow.json','README.md','AGENTS.md'].map(read).join(' ');
assert.doesNotMatch(app,/\bdownload\s+kit\b|\.zip\b|sandbox:\/|a\.download\s*=|clm-platform|chatgpt\.site|localhost|127\.0\.0\.1/i);
assert(app.includes('https://createlocalmarketing.github.io/dev/0-websites/'));
assert(app.includes('https://github.com/createlocalmarketing/dev/'));
console.log('Verified 30 stages, 169 steps, reachable branches and public handoff links.');
