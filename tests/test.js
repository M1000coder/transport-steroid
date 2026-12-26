const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
assert(!/https?:\/\//.test(html.replace('www.w3.org','')),'no external refs');
const m=html.match(/<script id="engine">([\s\S]*?)<\/script>/);assert(m,'engine present');
const fn=new Function(m[1]+';return {TOOLS,KINDS,computeTool}');const {TOOLS,KINDS,computeTool}=fn();
assert.strictEqual(TOOLS.length,20,'20 tools');
assert.strictEqual(new Set(TOOLS.map(t=>t.name)).size,20,'unique tools');
let checks=0;
for(const t of TOOLS){const defs=KINDS[t.kind.split(':')[0]];assert(defs,t.name+' kind');
 const v=defs.map(d=>d[1]);const o=computeTool(t,v);
 assert(Number.isFinite(o.result),t.name+' finite');assert(Number.isFinite(o.plus10),t.name+' contingency');
 const v2=v.slice();v2[0]=v2[0]*2+1;assert(computeTool(t,v2).result!==o.result,t.name+' reacts to input');checks+=4;}
for(const id of ['search','tool','fields','result','detail','export','import'])assert(html.includes('id="'+id+'"'),id);
assert(fs.existsSync(__dirname+'/../LICENSE'));assert(fs.existsSync(__dirname+'/../tools.json'));
console.log('OK',TOOLS.length,'tools',checks+9,'checks');
