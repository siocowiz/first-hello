const fs=require('fs'),vm=require('vm');
const dir=process.argv[2];
const ctx={window:{}};ctx.window=ctx;vm.createContext(ctx);
const code=['scenes.js','dialogues.js','missteps.js','fieldnotes.js'].map(f=>fs.readFileSync(dir+'/'+f,'utf8').replace(/^'use strict';/,'')).join('\n;\n')+'\n;globalThis.__g=typeof groupNames!=="undefined"?groupNames:null;';
vm.runInContext(code,ctx);
const out=[];
for(const s of ctx.scenes){
 out.push(`@${s.id}  {${s.category} · ${s.name} — ${s.caption}}`);
 for(const [label,turns] of ctx.dialogues[s.id]){
  out.push('# '+label);
  for(const [who,line] of turns) out.push((who==='You'?'Y: ':'T: ')+line);
 }
 out.push('');
}
fs.writeFileSync('current_convos.txt',out.join('\n'));
fs.writeFileSync('topics_current.json',JSON.stringify(ctx.topics,null,1));
console.log(ctx.scenes.length, JSON.stringify(ctx.__g));
const lens=ctx.scenes.flatMap(s=>ctx.dialogues[s.id].map(r=>r[1].length));console.log('avg turns',lens.reduce((a,b)=>a+b)/lens.length, Math.max(...lens));
