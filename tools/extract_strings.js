// Collect every Taglish content string shown in the app (unique), in a stable order.
const fs=require('fs'),vm=require('vm');const dir=require("path").join(__dirname,"..","app","assets");
const ctx={};ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(['scenes.js','dialogues.js','missteps.js','fieldnotes.js','hearts.js','conversations.js','topics.js'].map(f=>fs.readFileSync(dir+'/'+f,'utf8').replace(/^.use strict.;/,'')).join('\n;\n'),ctx);
const app=fs.readFileSync(dir+'/app.js','utf8');
const out=new Map();const add=(s,ctxs)=>{if(typeof s==='string'&&s.trim()&&!out.has(s))out.set(s,ctxs)};
for(const s of ctx.scenes){
  const c=s.name+' ('+s.caption+')';
  add(s.open,c);(s.variants||[]).forEach(v=>add(v,c));add(s.exit,c);add(s.text,c);
  for(const [label,turns] of ctx.dialogues[s.id]||[]){add(label,c+' [branch label]');turns.forEach(([w,l])=>add(l,c+' ['+w+']'));}
  const m=ctx.missteps[s.id];if(m){m.bad.forEach(([w,l])=>add(l,c+' [awkward version, '+w+']'));add(m.why,c+' [why it went wrong]');add(m.repair,c+' [recovery line]');}
}
for(const t of ctx.topics){const c='Topic: '+t.label;[...t.openers,...t.followups,t.share,t.exit].forEach(x=>add(x,c));t.convo.forEach(([w,l])=>add(l,c+' ['+w+']'));}
// hand-written lines inside app.js (SOS, exit cues, distractors, mindset) are marked with /*tl*/ later
fs.writeFileSync('strings.json',JSON.stringify([...out.entries()].map(([s,c],i)=>({i,s,c})),null,0));
console.log(out.size,'unique strings', [...out.keys()].join('').length,'chars');
