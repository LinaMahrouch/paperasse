#!/usr/bin/env node
// node scripts/build.mjs out.html me.plan.json   Checks a plan and makes the page.
import fs from 'fs';
const [out,file]=process.argv.slice(2);if(!out||!file){console.error('Usage: node build.mjs out.html me.plan.json');process.exit(1)}
let p;try{p=JSON.parse(fs.readFileSync(file,'utf8'))}catch(e){console.error('Not valid JSON: '+e.message);process.exit(1)}
const bad=[],day=/^\d{4}-\d\d-\d\d$/;if(!p.name)bad.push('missing "name"');if(!Array.isArray(p.papers)||!p.papers.length)bad.push('needs at least one paper');
const ids=new Set((p.papers||[]).map(x=>x.id));if(ids.size!==(p.papers||[]).length)bad.push('two papers share an "id"');if((p.papers||[]).length>14)bad.push('more than 14 papers');
(p.papers||[]).forEach(x=>{const w=x.id||x.title||'?';if(!x.id||!x.title)bad.push(`${w}: needs "id" and "title"`);if(x.due&&!day.test(x.due))bad.push(`${w}: "due" must look like 2027-03-15`);if(!day.test(x.checked||''))bad.push(`${w}: "checked" must be the date its rules were checked`);if(!/^https:\/\//.test(x.link||''))bad.push(`${w}: needs an official https link`);(x.needs||[]).forEach(n=>{if(!ids.has(n))bad.push(`${w}: needs "${n}", which is not in the plan`)});
 if(Date.now()-new Date(x.checked)>90*864e5)console.error(`Warning: ${w} was last checked over 90 days ago. Check the official page again.`)});
const KINDS=['visa','cvec','health','bank','visale','meals','doctor','apl','permit','work','cover','crous','tax','aid','move','drive'];(p.papers||[]).forEach(x=>{if(x.kind&&!KINDS.includes(x.kind))console.error(`Note: the narrator has no line for kind "${x.kind}" and will use a general one. Known kinds: ${KINDS.join(', ')}`)});
const loop=(id,seen=[])=>seen.includes(id)?[...seen,id]:(p.papers.find(x=>x.id===id)?.needs||[]).map(n=>loop(n,[...seen,id])).find(Boolean);for(const x of p.papers||[]){const l=loop(x.id);if(l){bad.push('these papers wait for each other: '+l.join(' > '));break}}
const flat=JSON.stringify(p);if(/\b[12] ?\d{2} ?(0[1-9]|1[0-2]) ?\d{2} ?\d{3} ?\d{3}( ?\d{2})?\b/.test(flat)||/\bFR\d{2}[ \dA-Z]{20,}/.test(flat))bad.push('this looks like it holds a social security number or an IBAN. Take it out: the page is made to be shared');
if(bad.length){console.error('Not built:\n- '+bad.join('\n- '));process.exit(1)}
fs.writeFileSync(out,fs.readFileSync(new URL('../assets/flock.html',import.meta.url),'utf8').replace('__PLAN__',()=>flat.replace(/</g,'\\u003c')).replace('__VOICE__',()=>fs.readFileSync(new URL('../assets/voice.json',import.meta.url),'utf8')));console.log(`${out}: ${p.papers.length} papers, ${p.papers.filter(x=>x.done).length} done`);
