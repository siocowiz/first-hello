'use strict';
const main=document.querySelector('#main'), toast=document.querySelector('#toast');
const el=(tag,val,cls)=>{const node=document.createElement(tag);if(val!==undefined&&val!==null)node.textContent=val;if(cls)node.className=cls;return node};
const add=(node,...children)=>{node.append(...children);return node};
const button=(label,fn,cls)=>{const b=el('button',label,cls);b.type='button';b.addEventListener('click',fn);return b};
let topicGroup='all',page='home',homeMode='meet',familyMode='all',inPersonMode='categories',query='',current=null,tab='say',toastTimer=0;
const notice=text=>{toast.textContent=text;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toast.textContent=''},1600)};
const scroll=()=>window.scrollTo(0,0);
const palettes=[['system','System'],['original','Original Green'],['warm','Warm Paper'],['dark','Dark']];
let palette='system';
try{const saved=localStorage.getItem('firsthello.palette');if(palettes.some(([k])=>k===saved))palette=saved;}catch{}
document.documentElement.dataset.palette=palette;
const lineIcons={
 meet:'M4 5h13a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M7 10h7',text:'M4 4h16v16H4z M8 8h8 M8 12h8 M8 16h5',topics:'M9 18h6 M10 22h4 M8 15a6 6 0 1 1 8 0l-1 3H9z',practice:'M4 19l4-.8 11-11L16 4 5 15z M14 6l3 3 M12 20h8',saved:'M12 3l2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z',theme:'M12 3a9 9 0 1 0 0 18h1.3a1.7 1.7 0 0 0 1.5-2.4c-.6-1.3.4-2.6 1.8-2.6H18a3 3 0 0 0 3-3 10 10 0 0 0-9-10z M7.5 11h.1 M10 7h.1 M14.5 7h.1 M17.5 10h.1',
 warm:'M12 20s-8-5.2-8-10a4.3 4.3 0 0 1 8-2 4.3 4.3 0 0 1 8 2c0 4.8-8 10-8 10z M9 11h6',
 friend:'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M2 20a6 6 0 0 1 12 0 M14 16a6 6 0 0 1 8 4',
 keep:'M12 21c-4-2-7-5.5-7-10 2 0 3 1 4 2 0-4 1-7 4-10 1 3 4 5 4 9 1-1 1.5-2 1.5-3C20 12 19 18 12 21z',
 pinoy:'M3 10l2-5h14l2 5 M4 10v10h16V10 M3 10h18 M9 20v-6h6v6',
 kin:'M12 21V11 M12 11C9 11 6 9 6 5c4 0 6 2 6 6 M12 13c3 0 6-2 6-6-4 0-6 2-6 6 M7 21h10',
 trust:'M3 12l5-5 4 3 4-3 5 5 M8 7v0 M7 13l4 4a2 2 0 0 0 3 0l5-5 M3 12l4 4',
 tribe:'M12 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M5 14a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5 M19 14a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5 M6 21a6 6 0 0 1 12 0',
 deep:'M12 3v12 M7 10l5 5 5-5 M4 20h16',
 connect:'M10 13a4 4 0 0 0 6 1l4-4a4 4 0 0 0-6-6l-2 2 M14 11a4 4 0 0 0-6-1l-4 4a4 4 0 0 0 6 6l2-2',
 family:'M3 11l9-7 9 7 M5 10v10h14V10 M10 20v-6h4v6',
 work:'M3 7h18v13H3z M8 7V4h8v3 M3 12h18 M10 12v2h4v-2',
 chat:'M3 5h18v12h-7l-4 4v-4H3z M7 10h10 M7 13h6',
 market:'M4 8h16l1 12H3z M9 8V6a3 3 0 0 1 6 0v2',
 awk:'M12 21a9 9 0 1 0 0-18 9 9 0 1 0 0 18 M8 12h8',
 help:'M12 20s-8-5.2-8-10a4.3 4.3 0 0 1 8-2 4.3 4.3 0 0 1 8 2c0 4.8-8 10-8 10z',
 travel:'M21 4 2 11l8 3 3 8z M10 14 21 4',
 style:'M12 3l2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4z',
 service:'M4 8h13v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z M17 9h2a2 2 0 0 1 0 4h-2 M3 21h17 M8 3v2 M13 3v2',
 direct:'M4 5h16v12h-9l-5 4v-4H4z M12 8v4 M12 14h.1',
 business:'M7 4h10v16H5V4z M8 9h6 M8 13h6 M8 17h3 M17 7h2v14'
};
function lineIcon(key){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',lineIcons[key]||lineIcons.meet);svg.append(path);return svg;
}
const destinations=[['meet','In person'],['text','Text'],['topics','Topics'],['practice','Practice'],['saved','Saved']];
function primaryNav(){
 const nav=el('nav',null,'icon-nav');nav.setAttribute('aria-label','Main navigation');
 for(const [key,label] of destinations){
  const b=button(null,()=>{homeMode=key;familyMode='all';if(key==='meet')inPersonMode='categories';query='';home();scroll();main.querySelector('.icon-nav [aria-current="page"]')?.focus();});
  b.setAttribute('aria-label',label);b.title=label;
  if(key===homeMode)b.setAttribute('aria-current','page');
  b.append(lineIcon(key));nav.append(b);
 }
 return nav;
}
function palettePicker(){
 const select=el('select',null,'palette-select');select.setAttribute('aria-label','Color scheme');
 palettes.forEach(([key,label])=>{const option=el('option',label);option.value=key;select.append(option)});
 select.value=palette;
 select.addEventListener('change',()=>{palette=select.value;document.documentElement.dataset.palette=palette;try{localStorage.setItem('firsthello.palette',palette)}catch{}});
 const details=el('details',null,'theme-menu');
 const toggle=add(el('summary',null,'icon-control'),lineIcon('theme'));toggle.setAttribute('aria-label','Color scheme');toggle.title='Color scheme';
 select.addEventListener('change',()=>{details.open=false;toggle.focus()});
 details.append(toggle,add(el('label',null,'theme-picker'),el('span','Color scheme'),select));return details;
}

const tabs=(pairs,mode,fn)=>{
 const group=el('nav',null,'tabs');group.setAttribute('aria-label','View');
 pairs.forEach(([key,label])=>{const b=button(label,()=>fn(key),key===mode?'active':'');b.setAttribute('aria-pressed',String(key===mode));group.append(b)});return group;
};
function copy(text){
 if(!text.trim()){notice('Nothing to copy yet');return}
 try{if(window.FirstHelloNative){window.FirstHelloNative.copy(text);notice('Draft copied');return}}catch{}
 if(navigator.clipboard)navigator.clipboard.writeText(text).then(()=>notice('Draft copied'),()=>notice('Select the draft to copy it.'));
 else notice('Select the draft to copy it.');
}
const savedKey='firsthello.savedLines.v1';
let savedLines=[];
try{
 const raw=JSON.parse(localStorage.getItem(savedKey)||'[]');
 if(Array.isArray(raw))savedLines=raw.filter(x=>typeof x?.scene==='string'&&typeof x?.line==='string');
}catch{}
function storeLines(){
 try{localStorage.setItem(savedKey,JSON.stringify(savedLines));return true;}catch{return false;}
}
function saveLine(s,readLine){
 const selected=line=>savedLines.some(x=>x.scene===s.id&&x.line===line);
 const b=button('☆',()=>{
   const line=readLine().trim();if(!line){notice('Write a line first');return;}
   const old=savedLines,was=selected(line);
   savedLines=was?old.filter(x=>x.scene!==s.id||x.line!==line):[{scene:s.id,line},...old];
   if(!storeLines()){savedLines=old;notice('Could not save on this device');return;}
   sync();notice(was?'Removed from Saved':'Added to Saved');
 },'save-line');
 function sync(){
   const on=selected(readLine().trim());
   b.textContent=on?'★':'☆';
   b.setAttribute('aria-label',on?'Remove saved line':'Save this line');
   b.title=on?'Remove saved line':'Save this line';b.setAttribute('aria-pressed',String(on));
 }
 sync();return {b,sync};
}
function keepable(s,line,cls='quote'){
 const wrap=el('div',null,'keepable');
 return add(wrap,el('p',line,cls),saveLine(s,()=>line).b);
}
function showSaves(){
 main.append(add(el('div',null,'browse-heading'),el('h2','Saved lines'),el('p',savedLines.length+' saved','dim browse-count')));
 if(!savedLines.length){main.append(el('p','Tap ☆ beside a line you want to use later.','dim'));return;}
 savedLines.forEach(({scene,line})=>{
   const s=scenes.find(x=>x.id===scene),t=scene.startsWith('topic:')?scene.slice(6):null;
   const actions=add(el('div',null,'draft-options'),button('Copy',()=>copy(line),'secondary'));
   if(s)actions.append(button('Open scenario',()=>openScene(s,'say'),'secondary'));
   actions.append(button('Remove',()=>{
     const old=savedLines;savedLines=old.filter(x=>x.scene!==scene||x.line!==line);
     if(!storeLines()){savedLines=old;notice('Could not remove on this device');return;}home();notice('Removed from Saved');
   },'secondary'));
   main.append(add(el('section',null,'panel saved-card'),el('span',s?.name||t||'Saved line','meta'),el('p',line,'quote'),actions));
 });
}
function home(){
 page='home';current=null;main.replaceChildren();
 const mark=el('span',null,'stamp');mark.setAttribute('aria-hidden','true');mark.append(el('i'),el('i'));
 const masthead=add(el('header',null,'masthead'),add(el('div',null,'wordmark'),mark,el('h1','First Hello')),palettePicker());
 main.append(masthead,primaryNav());
 const title=destinations.find(([k])=>k===homeMode)[1];
 if(homeMode!=='saved')main.append(el('h2',title,'mode-title'));
 if(homeMode==='saved'){
  showSaves();
 }else if(homeMode==='topics'){
  showTopics();
 }else if(homeMode==='meet'){
  inPersonBrowse();
 }else{
  const list=el('div',null,'scene-list');
  const eligible=scenes.filter(s=>homeMode!=='text'||s.text);
  const search=el('input',null,'search');search.type='search';search.value=query;search.placeholder='Search: tawad, Grab, awkward…';search.setAttribute('aria-label','Search scenarios');
  search.addEventListener('input',()=>{query=search.value;drawMatches()});main.append(search);
  const picker=el('div',null,'filters');
  [['all','All'],...Object.entries(groupNames)].forEach(([key,label])=>{
   const b=button(label,()=>{familyMode=key;home()},key===familyMode?'secondary':'');b.setAttribute('aria-pressed',String(key===familyMode));picker.append(b);
  });
  main.append(picker,list);
  function drawMatches(){
   list.replaceChildren();
   const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
   const found=eligible.filter(s=>(familyMode==='all'||s.category===familyMode)&&terms.every(q=>[s.name,s.caption,s.open,s.tip,s.text,...s.variants,groupNames[s.category]].join(' ').toLowerCase().includes(q)));
   if(!found.length)list.append(el('p','No matches. Try a shorter search or tap All.','dim no-matches'));
   found.forEach(s=>{
    const b=button(null,()=>openScene(s,homeMode==='text'?'text':homeMode==='practice'?'practice':'say'),'card');
    add(b,el('span',s.icon,'icon'),add(el('span'),el('strong',s.name),el('small',s.caption)),el('span','›','arrow'));list.append(b);
   });
  }
  drawMatches();
 }
 main.append(button('Why these tips? · Research',research,'footer'));
}
function showTopics(){
 const groups=[...new Set(topics.map(t=>t.group))];
 const picker=el('div',null,'filters');
 [['all','All'],...groups.map(g=>[g,g])].forEach(([key,label])=>{
  const b=button(label,()=>{topicGroup=key;home()},key===topicGroup?'secondary':'');b.setAttribute('aria-pressed',String(key===topicGroup));picker.append(b);
 });
 main.append(picker);
 groups.filter(g=>topicGroup==='all'||g===topicGroup).forEach(g=>{
  const part=add(el('section',null,'browse-group'),el('h3',g));
  topics.filter(t=>t.group===g).forEach(t=>part.append(topicCard(t)));
  main.append(part);
 });
}
function topicCard(t){
 const s={id:'topic:'+t.label,name:t.label};
 const entry=el('details',null,'topic-card');
 entry.append(add(el('summary'),el('span',t.icon,'icon'),add(el('span'),el('strong',t.label),el('small',t.why,'topic-why')),el('span','＋','arrow')));
 const body=el('div',null,'topic-body');
 body.append(el('span','START HERE','meta'),...t.openers.map(line=>keepable(s,line,'variant')));
 body.append(el('span','IF THEY BITE','meta'),...t.followups.map(line=>keepable(s,line,'variant')));
 body.append(el('span','SHARE A LITTLE TOO','meta'),keepable(s,t.share,'variant'));
 const sample=el('details',null,'panel expound topic-sample');
 sample.append(add(el('summary'),add(el('span'),el('strong','See a full conversation'),el('small',t.convo.length+' lines, start to goodbye')),el('span','＋','arrow')),add(el('div',null,'transcript'),...t.convo.map(([who,line])=>bubble(s,who,line))));
 body.append(sample);
 body.append(el('span','AVOID','meta'),el('p',t.avoid,'dim'));
 body.append(el('span','A FRIENDLY EXIT','meta'),keepable(s,t.exit,'variant'));
 body.append(el('p',t.tip,'dim topic-tip'));
 entry.append(body);return entry;
}
function inPersonBrowse(){
 const shortNames={meet:'Quick hellos',connect:'Stay in touch',family:'Family & school',work:'Work',chat:'Chats & calls',market:'Marketplace',awk:'Boundaries',help:'Help',travel:'Travel',style:'Compliments',service:'Small talk',direct:'Hard talks',business:'Clients & vendors',warm:'Be liked',friend:'Make friends',keep:'Keep friends',pinoy:'Suki & kanto',kin:'Family hearts',trust:'Staff & suki',tribe:'Your people',deep:'Go deeper'};
 const heartKeys=['warm','friend','keep','pinoy','kin','trust','tribe','deep'];
 const groups=Object.entries(groupNames).map(([key,label])=>({key,label,items:scenes.filter(s=>s.category===key)})).filter(g=>g.items.length).sort((x,y)=>heartKeys.includes(y.key)-heartKeys.includes(x.key));
 const region=el('div',null,'in-person-browse');
 const search=el('input',null,'search');
 search.type='search';search.value=query;search.placeholder='Search all scenarios…';search.setAttribute('aria-label','Search scenarios');
 search.addEventListener('input',()=>{query=search.value;draw()});
 main.append(search,region);
 function setView(view,group='all'){
   query='';inPersonMode=view;familyMode=group;home();scroll();
   main.querySelector('.browse-title')?.focus();
 }
 function scenario(s){
   const b=button(null,()=>openScene(s,'say'),'card');
   return add(b,el('span',s.icon,'icon'),add(el('span'),el('strong',s.name),el('small',s.caption)),el('span','›','arrow'));
 }
 function heading(title,count,action){
   const h=el('h2',title,'browse-title');h.tabIndex=-1;
   return add(el('div',null,'browse-heading'),add(el('div'),h,el('p',count,'dim browse-count')),action);
 }
 function section(g,items){
   if(!items.length)return;
   const part=add(el('section',null,'browse-group'),el('h3',g.label),...items.map(scenario));
   region.append(part);
 }
 function draw(){
   const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
   region.replaceChildren();
   if(terms.length){
     const matches=groups.map(g=>[g,g.items.filter(s=>terms.every(w=>[s.name,s.caption,s.open,s.tip,s.text,...s.variants,g.label].join(' ').toLowerCase().includes(w)))]);
     const count=matches.reduce((n,[,items])=>n+items.length,0);
     region.append(heading('Search results',count+' found',button('Clear search',()=>{query='';search.value='';draw();search.focus()},'secondary')));
     matches.forEach(([g,items])=>section(g,items));
     if(!count)region.append(el('p','No matches. Try a shorter search.','dim no-matches'));
     return;
   }
   if(inPersonMode==='categories'){
     region.append(heading('Categories','',button('Show all',()=>setView('all'),'secondary')));
     const grid=el('div',null,'category-grid');
     groups.forEach(g=>{
       const b=button(null,()=>setView('group',g.key),'card category-card');
       b.title=g.label;b.setAttribute('aria-label',g.label+', '+g.items.length+' scenarios');
       grid.append(add(b,add(el('span',null,'category-glyph'),lineIcon(g.key)),el('strong',shortNames[g.key]||g.label)));
     });
     region.append(grid);
   }else if(inPersonMode==='all'){
     region.append(heading('All scenarios',scenes.length+' scenarios',button('Categories',()=>setView('categories'),'secondary')));
     groups.forEach(g=>section(g,g.items));
   }else{
     const g=groups.find(x=>x.key===familyMode);
     region.append(heading(g.label,g.items.length+' scenarios',button('All categories',()=>setView('categories'),'secondary')));
     const list=el('section',null,'browse-group');
     region.append(add(list,...g.items.map(scenario)));
   }
 }
 draw();
}
function openScene(s,mode){
 current=s;page='scene';tab=mode;main.replaceChildren();
 main.append(button('Scenarios',()=>{home();scroll()},'back'),add(el('header',null,'subhead'),el('div',groupNames[s.category],'meta'),el('h1',s.name),el('p',s.caption,'dim')),tabs([['say','What to say'],...(s.text?[['text','What to text']]:[]),['practice','Practice']],mode,k=>openScene(s,k)));
 if(mode==='say'){
  main.append(add(el('section',null,'panel'),el('span','TRY THIS','meta'),keepable(s,s.open),el('p',s.tip,'dim')));
  main.append(expound(s),misstep(s));
  const variants=add(el('section',null,'panel'),el('h2','Other ways to say it'));s.variants.forEach(line=>variants.append(keepable(s,line,'variant')));main.append(variants,add(el('section',null,'panel'),el('span','A FRIENDLY EXIT','meta'),keepable(s,s.exit,'variant')));
 }else if(mode==='text'){
  const box=el('textarea');box.setAttribute('aria-label','Editable draft');box.value=s.text;
  const keeper=saveLine(s,()=>box.value);box.addEventListener('input',keeper.sync);
  const controls=add(el('div',null,'draft-options'),button('Copy draft',()=>copy(box.value),'primary'),keeper.b);
  const drafts=add(el('section',null,'panel'),el('h2','Other ways to reply')); [s.open,...s.variants].filter(line=>line!==s.text).forEach(line=>drafts.append(button(line,()=>{box.value=line;keeper.sync();box.focus();notice('Draft updated')},'choice')));
  main.append(add(el('section',null,'panel'),el('h2','Make it yours'),el('p','Edit the brackets, then copy if it sounds like you.','dim'),box,controls),expound(s),misstep(s),drafts);
 }else{
  const feedback=el('p',null,'feedback');feedback.hidden=true;feedback.setAttribute('aria-live','polite');
  const panel=add(el('section',null,'panel'),el('span','ONE QUICK REP','meta'),el('p',s.cue,'quote'));
  const order=s.id.length%3,choices=s.choices.slice(order).concat(s.choices.slice(0,order));
  choices.forEach(([line,note])=>{
   const b=button(line,()=>{
    panel.querySelectorAll('button').forEach(x=>{x.classList.toggle('picked',x===b);x.setAttribute('aria-pressed',String(x===b))});
    feedback.hidden=false;feedback.textContent=note;
   },'choice');b.setAttribute('aria-pressed','false');panel.append(b);
  });
  panel.append(feedback);main.append(writeReply(s),panel,misstep(s),button('See full conversation',()=>openScene(s,'say'),'secondary'));
 }scroll();
}
function misstep(s){
 const entry=missteps[s.id];
 const panel=el('details',null,'panel expound misstep');
 const transcript=el('div',null,'transcript');
 entry.bad.forEach(([who,line])=>transcript.append(add(el('p',null,'bubble '+(who==='You'?'you':'')),el('span',who),document.createTextNode(line))));
 panel.append(
   add(el('summary'),add(el('span'),el('strong','What not to say'),el('small','See the awkward version and how to recover')),el('span','＋','arrow')),
   add(el('div',null,'expound-content'),transcript,el('span','BAKIT SUMABLAY','meta'),el('p',entry.why,'dim'),el('span','PAANO BUMAWI','meta'),keepable(s,entry.repair,'repair'))
 );
 return panel;
}
function bubble(s,who,line){
 const node=add(el('p',null,'bubble '+(who==='You'?'you':'')),el('span',who),document.createTextNode(line));
 if(who==='You')node.append(saveLine(s,()=>line).b);
 return node;
}
function replyFeedback(raw,model){
 const cleaned=raw.trim();const words=cleaned.split(/\s+/);
 const exact=cleaned.toLowerCase().replace(/[.,!?]/g,'')===model.toLowerCase().replace(/[.,!?]/g,'');
 const personal=/\b(lagi ka na lang|lagi kang|puro ka|tamad ka|wala kang disiplina|ang sensitive mo|kapal ng mukha|toxic ka|bobo ka|ikaw kasi)\b/i.test(cleaned);
 const repeated=/[!?]{3,}/.test(cleaned);
 const questions=(cleaned.match(/\?/g)||[]).length;
 const soft=/\b(salamat|thank you|gets|fair|sorry|po|okay lang)\b/i.test(cleaned);
 if(exact)return ['You landed on the sample approach. Use it only if it sounds like you.','Try saying it once out loud; trim anything you wouldn’t normally say.'];
 if(personal)return [soft?'You included a softer phrase. The personal label can still take over.':'Your reply makes your reaction clear. A personal label may put them on the defensive.','Try replacing the label with what happened and what you need next.'];
 if(words.length>42)return ['There’s detail to work with, but it may be a lot for one turn.','Lead with your main point in one or two sentences, then pause.'];
 if(questions>2)return ['You gave them openings to answer. Several questions together can feel like an interview.','Pick the one question whose answer you most want to hear.'];
 if(repeated)return ['Your reaction comes through. The extra punctuation can make a text read louder than you meant.','Try one punctuation mark, then read the line as you would say it.'];
 if(soft)return ['You used a polite or acknowledging phrase.','Check that the next part still says what you mean. For a boundary, don’t let “sorry” turn a no into a maybe.'];
 if(words.length<=3)return ['It’s easy to say without overexplaining.','That can be enough in passing. If you want to keep talking, add one detail or one follow-up question.'];
 return ['Your reply is short enough to leave room for their turn.','Check that it answers what they just said before opening a new topic.'];
}
function takePrompt(turns){
 const index=turns.findIndex(([who],i)=>who==='Them'&&turns.slice(i+1).some(([w])=>w==='You'));
 return {prompt:turns[index]?.[1],before:turns.slice(0,index).filter(([w])=>w==='You').at(-1)?.[1],model:turns.slice(index+1).find(([w])=>w==='You')?.[1]};
}
function writeReply(s){
 const runs=dialogues[s.id];let idx=0;
 const panel=add(el('section',null,'panel reply-practice'),el('h2','Write your own reply'),el('p','Try it first, then compare. Nothing is sent or saved.','dim'));
 const body=el('div');panel.append(tabs(runs.map(([label],i)=>[String(i),label]),'0',i=>{
  idx=Number(i);panel.querySelectorAll('.tabs button').forEach((b,k)=>{b.classList.toggle('active',k===idx);b.setAttribute('aria-pressed',String(k===idx));});draw();
 }),body);draw();
 function draw(){
   const box=el('textarea');box.placeholder='Type what you’d actually say…';box.setAttribute('aria-label','Your practice reply');
   const response=el('div',null,'practice-response');response.setAttribute('aria-live','polite');
   const {prompt,before,model}=takePrompt(runs[idx][1]);
   const check=button('Check my reply',()=>{
     if(!box.value.trim()){response.replaceChildren(el('p','Write a reply first.','dim'));box.focus();return;}
     const [worked,tryNext]=replyFeedback(box.value,model);
     response.replaceChildren(add(el('div',null,'feedback'),el('p',worked),el('p',tryNext)),el('span','ONE WAY TO SAY IT','meta'),keepable(s,model,'variant'),el('small','Offline coaching prompts, not a judgment of how they’ll react.','dim'));
   },'primary');
   box.addEventListener('input',()=>response.replaceChildren());
   body.replaceChildren(...(before?[el('p','You said: '+before,'dim')]:[]),el('span','THEY SAY','meta'),el('p',prompt,'quote'),box,check,response);
 }
 return panel;
}
const shortBranch={
 direct:'Gets. Ito yung next step na kailangan natin i-confirm. Balikan natin sa napag-usapang oras.',
 business:'Sige. Para di na humaba, paki-confirm na lang yung next step by text.',
 work:'Okay, salamat. Balikan na lang natin kung may kailangan pang linawin.',
 awkward:'Sige. Di na natin kailangan pahabain.',
 connect:'Gets. Good seeing you! Ingat.',
 family:'Sige po, nice seeing you. Ingat po!',
 market:'Okay, thanks. Message na lang if may update.',
 chat:'Sige, thanks! Message na lang ulit kung may kailangan.',
 service:'Okay po, salamat!',
 travel:'Got it, thank you!'
};
const shortSpecific={
 loan:'Gets. Hindi pa rin ako makakapagpautang, ha.',favors:'Sige. Yung napag-usapan lang talaga yung kaya ko.',late:'Okay. Eight a.m. yung opening. Message me before shift kung may delay.',contractor:'Sige. Pa-confirm na lang kung kailan natin puwedeng sabay i-check yung pinto.',broker:'Thanks. Pa-send na lang ng terms in writing, then I’ll review.',customer:'Okay, salamat. If may stuck na order ulit, puwede n’yo akong sabihan kung gusto n’yo ng second quote.',hangout:'Sige, no worries. Nandun pa rin kami kung biglang free ka.',call:'Sige, kailangan ko na talagang mag-go. Ingat!',motivate:'Okay. Unahin natin yung isang napag-usapang task, saka tayo mag-check in.',conflictstaff:'Okay. Bigyan natin ng konting time. Balikan natin ito nang private.'
};
function expound(s){
 const runs=dialogues[s.id]||[['Example',s.convo]];
 const thread=el('div',null,'transcript');
 function show(index){thread.replaceChildren(...runs[index][1].map(([who,line])=>bubble(s,who,line)));}
 const panel=el('details',null,'panel expound');
 const summary=add(el('summary'),add(el('span'),el('strong','Expound mode'),el('small',runs.length+' full conversations + reply paths')),el('span','＋','arrow'));
 let state='engaged',run=0;
 const layout=el('div',null,'expound-content');
 function draw(){
   const branches=tabs([['engaged','Engaged'],['short','Short reply'],['repair','Na-off']],state,k=>{state=k;draw();layout.querySelector('.tabs [aria-pressed="true"]')?.focus()});
   layout.replaceChildren(el('span','HOW DID THEY RESPOND?','meta'),branches);
   if(state==='engaged'){
     const choices=tabs(runs.map(([label],i)=>[String(i),label]),String(run),i=>{
       run=Number(i);choices.querySelectorAll('button').forEach((b,k)=>{b.classList.toggle('active',k===run);b.setAttribute('aria-pressed',String(k===run));});show(run);
     });
     show(run);layout.append(choices,thread);
   }else if(state==='short'){
     layout.append(el('p','If they only say “Okay” or “Sige,” you don’t have to fill the silence. If something still needs a decision, leave one clear next step.','dim'),keepable(s,shortSpecific[s.id]||shortBranch[s.category]||s.exit,'variant'));
   }else{
     layout.append(el('p','If your line came out wrong, acknowledge the specific thing, then give them room.','dim'),el('span','IF IT SOUNDED LIKE THIS','meta'),el('p',missteps[s.id].bad[0][1],'dim'),el('span','TRY THIS INSTEAD','meta'),keepable(s,missteps[s.id].repair,'repair'));
   }
 }
 panel.append(summary,layout);draw();return panel;
}
function research(){
 page='research';main.replaceChildren();
 main.append(button('Scenarios',()=>{home();scroll()},'back'),add(el('header',null,'subhead'),el('div','THE RESEARCH','meta'),el('h1','Listen, then add a little.')),el('p','We looked at research for what helps, and older Pinoy public threads for how people write. The examples here are original, not quotes or a promise of how someone will respond.','dim'));
 const list=el('ul',null,'research');
 [
  ['Ask a real follow-up.','In get-acquainted conversations, asking questions tied to the other person’s answer was associated with greater liking across the studies. It’s about listening, not racking up questions.','Huang et al. (2017)','https://dash.harvard.edu/entities/publication/73120379-2eb6-6bd4-e053-0100007fdf3b'],
  ['Take turns.','Structured get-acquainted experiments found that taking turns sharing was linked with greater liking and closeness compared with one person sharing at length before switching. Keep early details light.','Sprecher et al. (2013)','https://doi.org/10.1016/j.jesp.2013.03.017'],
  ['Don’t grade yourself from one pause.','Across several samples, people underestimated how much conversation partners liked talking to them. That’s a reason not to assume the worst, not a way to read someone’s mind.','Boothby et al. (2018)','https://doi.org/10.1177/0956797618783714'],
  ['A little connection counts.','Across daily-life studies, more interactions with acquaintances were linked to greater well-being and belonging. A short hello can be a goal in itself.','Sandstrom & Dunn (2014)','https://pubmed.ncbi.nlm.nih.gov/24769739/'],
  ['Short, ordinary Taglish.','Older public threads mix English and Filipino naturally, often in fragments. People react to one detail instead of giving a polished three-part reply.','r/Philippines · June 2021','https://www.reddit.com/r/Philippines/comments/o69oos/'],
  ['Disagree with the movie, not the person.','In this pre-ChatGPT thread, people say what worked or bored them and move on to another suggestion. It informed the movie and recommendation examples.','r/CasualPH · November 2022','https://www.reddit.com/r/CasualPH/comments/yjxumx/'],
  ['Close without inventing an excuse.','Public discussion examples suggest a brief signal you need to go, then an actual goodbye. This is practical advice, not a research result.','r/socialskills · 2021','https://www.reddit.com/r/socialskills/comments/oxjdgv/'],
  ['Have a topic and an exit ready.','Debra Fine’s published guide covers getting started, listening, and making a gracious exit.','The Fine Art of Small Talk · publisher','https://www.hachettebookgroup.com/titles/debra-fine/the-fine-art-of-small-talk/9780306831225/'],
  ['Facebook tone check.','Public Facebook comments reproduced in a 2021 article range from plain Tagalog to short, polite lines with a quick laugh. They were a tone reference, not private chats.','Interaksyon · February 2021','https://interaksyon.philstar.com/celebrities/2021/02/19/185918/as-weekend-approaches-kris-aquino-asks-followers-what-de-stress-them-with-pagod-meme-template/'],
  ['A little levity, when it fits.','Brooks organizes habits around topics, asking, lightness, and kindness. The goal is a better exchange, not a mandatory joke.','Talk · publisher','https://www.penguinrandomhouse.com/books/708473/talk-by-alison-wood-brooks/']
 ].forEach(([title,note,ref,url])=>{const a=el('a',ref);a.href=url;list.append(add(el('li'),el('strong',title),el('p',note),a))});
 main.append(list,el('p','Works offline. No login, chat upload, messaging access, or live AI. Research links open in your browser.','dim'));scroll();
}
window.goHome=()=>{if(page==='home'&&homeMode==='meet'&&inPersonMode==='categories'&&!query)return false;if(page==='home'){homeMode='meet';inPersonMode='categories';familyMode='all';query='';}home();scroll();return true};
home();
