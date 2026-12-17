"""Exercise the packaged design and optional in-place web data upgrade."""
import http.server, functools, tempfile, threading, zipfile, sys, pathlib
from playwright.sync_api import sync_playwright
folder=tempfile.TemporaryDirectory()
captures=pathlib.Path('/tmp/firsthello-lengths')
captures.mkdir(exist_ok=True)
class Handler(http.server.SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path=='/favicon.ico':
   self.send_response(204);self.end_headers();return
  super().do_GET()
 def end_headers(self):
  self.send_header("Cache-Control","no-store")
  super().end_headers()
 def log_message(self,*args):pass
def extract(path):
 with zipfile.ZipFile(path) as apk:
  for item in apk.namelist():
   if item.startswith('assets/'):apk.extract(item,folder.name)
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Handler,directory=folder.name+"/assets"))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(viewport={"width":412,"height":824},device_scale_factor=2)
 errors=[]
 p.on('pageerror',lambda e:errors.append(e.stack))
 p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' else None)
 dialogs=[]
 def handle(d):
  dialogs.append(d.message)
  if reject[0]: d.dismiss()
  else:d.accept()
 reject=[False]
 p.on('dialog',handle)
 p.add_init_script("""window.FirstHelloNative={
   stop(){},time(){return -1},isLocked(){return false},due(){},barTheme(v){window.night=v},
   copyDraft(text){window.lastCopy=text;window.draftResult(true);},
   backup(data){window.output=data},lock(v){window.lockCalled=v}
 };""")
 url=f'http://127.0.0.1:{server.server_port}/index.html'
 ev=p.evaluate
 def snap(name):
  ev('document.fonts.ready')
  p.screenshot(path=str(captures/(name+'.png')),full_page=True)
 def size(w,h): p.set_viewport_size({'width':w,'height':h})
 def press(selector): p.locator(selector).click(timeout=2000)
 if len(sys.argv)>1:
  extract(sys.argv[1]);p.goto(url)
  ev("""()=>{setPrefs({words:{'tl:court:0':'Nice! Saan ako magpapalista?'},topPlaces:['court'],turnRun:{keys:['court:0'],n:0}});
   store.set(PEOPLE_KEY,[{id:'a',name:'Sam',next:'Kumusta yung tournament?'}]);
   store.set(JOURNAL_KEY,[{id:'j',date:today(),who:'Sam',person:'a',mood:2,worked:'Thursday doubles'}]);
   toggleSave('outing',outings.get('court').lines[1]);}""")
  raw=ev('backupData()')
  p.goto('about:blank')
 extract('First-Hello.apk')
 p.goto(url)
 snap('home')
 print('home',ev("document.body.innerText"),errors,flush=True)
 size(360,724)
 snap('compact')
 def mode(value):
  press('input[name="length"][value="'+value+'"]')
 def screen(name):
  ev("document.fonts.ready")
  p.screenshot(path=str(captures/(name+'.png')))
 mode('long')
 screen('long')
 snap('long-full')
 mode('deep')
 screen('deep')
 snap('deep-full')
 ev('window.scrollTo(0,1450)')
 p.wait_for_timeout(240)
 screen('middle')
 assert ev('getComputedStyle($("#lengths")).position==="sticky"&&$("#lengths").getBoundingClientRect().top<2')
 p.reload()
 p.wait_for_timeout(280)
 assert ev("lengthMode==='deep' && Math.abs(window.scrollY-1450)<5")
 ev("window.scrollTo(0,document.body.scrollHeight)")
 screen('close')
 mode('short')
 assert ev("lengthMode==='short' && !window.scrollY")
 p.emulate_media(color_scheme='dark')
 press('#another')
 snap('night')
 press('#topic')
 snap('topics')
 press('#back')
 press('#gear')
 snap('settings')
 assert ev("night && story.id==='queue' && view==='settings'")
 if len(sys.argv)>1:
  assert ev("""raw=>Object.entries(JSON.parse(raw).data).every(([k,v])=>localStorage.getItem(k)===v)""",raw)
  press('text=Saved notes')
  snap('archive')
  assert 'Thursday doubles' in p.inner_text('#content')
  assert 'Nice! Saan ako' in p.inner_text('#content')
  assert 'tournament?' in p.inner_text('#content')
  p.fill('#search','tournament')
  assert p.locator('article').count()==1
  assert ev('window.goHome()')
  press('text=Backup & restore')
  press('text=Save a backup')
  exported=ev('output')
  assert ev('JSON.parse(output).format==="FirstHelloPlus1"')
  press('text=Restore a backup')
  assert ev("output===''")
  ev('restorePlus("not a backup")')
  assert 'Nothing changed' in dialogs[-1] and exported==ev('backupData()')
  ev("""raw=>{let data=JSON.parse(raw); data.data['firsthello.people.v1']='[{"name":"missing id"}]';restorePlus(JSON.stringify(data))}""",raw)
  assert 'Nothing changed' in dialogs[-1] and exported==ev('backupData()')
  reject[0]=True
  ev('raw=>restorePlus(raw)',raw)
  assert 'Replace' in dialogs[-1] and exported==ev('backupData()')
  reject[0]=False
  ev("""raw=>{const old=Storage.prototype.setItem;let fail=true;Storage.prototype.setItem=function(k,v){
    if(fail&&k===peopleKey){fail=false;throw new Error('simulated write failure')}
    return old.call(this,k,v)
   }; restorePlus(raw); Storage.prototype.setItem=old;}""",raw)
  assert 'failed' in dialogs[-1] and exported==ev('backupData()')
  ev("localStorage.clear()")
  ev('raw=>restorePlus(raw)',raw)
  assert 'restored' in dialogs[-1] and ev('archive().length>=4 && story.id==="return"')
  ev('raw=>restorePlus(raw)',exported)
  assert 'restored' in dialogs[-1] and ev('story.id==="queue"')
  print('PASS v6 in-place data, notes, search, v6 and v7 import, malformed/cancelled restore, rollback')
 ev('localStorage.clear()')
 p.emulate_media(color_scheme='light')
 size(412,824)
 p.reload()
 snap('home')
 assert ev("!goHome()&&story.id==='return'&&document.querySelectorAll('#home button:not(nav button)').length===3")
 assert ev("document.images.length===3&&[...document.images].every(i=>i.naturalWidth>0)&&document.fonts.check('16px DM')&&document.fonts.check('500 24px Fraunces')")
 ev('FirstHelloNative.deviceDark=()=>true;window.onDeviceTheme()')
 assert ev('night')
 ev('FirstHelloNative.deviceDark=()=>false;window.onDeviceTheme()')
 assert not ev('night')
 press('#gear')
 assert not p.locator('text=Saved notes').count()
 p.select_option('select >> nth=0','en')
 p.select_option('select >> nth=1','dark')
 p.locator('input[type=checkbox]').first.check()
 press('#back')
 snap('large')
 p.reload()
 assert ev("story.id==='return' && language==='en' && large && night && document.querySelector('mark').textContent==='again'")
 press('#topic')
 press('button:text-is("Badminton")')
 assert ev("story.topic==='court' && filter==='court'")
 for i in range(4):
  press('#another')
  assert ev("story.topic==='court'")
 p.reload()
 assert ev("filter==='court' && story.id==='pair'")
 ev("lastDate='yesterday'; window.onReturn()")
 assert ev('filter==="court"&&story.id==="pair"')
 assert ev('document.querySelectorAll("#scenarios button").length===36')
 assert ev('getComputedStyle(document.querySelector("mark")).backgroundImage==="none"')
 press('#scenarios details[open] button:not([aria-current]) >> nth=0')
 chosen = ev('story.id')
 assert chosen != 'pair'
 ev("const prev=read(placeKey);prev.date='yesterday';save(placeKey,JSON.stringify(prev))")
 p.reload()
 assert ev('story.id') == chosen
 assert ev('document.querySelectorAll("#scenarios [aria-current]").length===1')
 assert 'Visited' in p.locator('#scenarios details[open]').inner_text()
 ev("window.quickOpen('HOME')")
 press('#gear')
 assert ev('window.goHome()&&!window.goHome()')
 print('PASS clean launch, language, theme, larger text, topic filter, rollover, return & back')
 ev('localStorage.clear()')
 p.reload()
 ev('document.fonts.ready')
 assert ev("""()=>conversations.length===36&&new Set(conversations.map(s=>s.id)).size===36&&
  Object.keys(topics).every(k=>conversations.filter(c=>c.topic===k).length===4)&&
  conversations.every(s=>s.tip&&skills[s.id]&&s.lines.length===5&&s.lines.every(pair=>pair.length===2&&pair.every(x=>x.trim())))""")
 for w,h in [(320,568),(360,690),(360,720),(384,760),(393,780),(412,824),(432,915),(800,400)]:
  size(w,h)
  if w==320: snap('tiny')
  info=ev("""()=>{
   const result={width:0,visible:0,overflow:0,missing:0,ids:[],max:0,h:0};
   for(const l of ['tl','en']){
    language=l;
    for(let i=0;i<36;i++){
     if(l==='tl')result.ids.push(story.id);
     render();
     if(!document.querySelector('dd mark')||document.querySelectorAll('dd').length!==5)result.missing++;
     result.width=Math.max(result.width,document.documentElement.scrollWidth-innerWidth);
     result.h=Math.max(result.h,$('aside').getBoundingClientRect().bottom);
     if($('#another').getBoundingClientRect().bottom<=innerHeight+1)result.visible++;
     if($('aside').getBoundingClientRect().bottom>innerHeight)result.overflow++;
     result.max=Math.max(result.max,document.body.scrollHeight-innerHeight);
     next();
    }
   }
   result.ids=new Set(result.ids).size;
   return result;
  }""")
  print(w,h,info)
  if h>=568: assert info['overflow']==0
  if w>=360 and h>=690: assert info['visible']==72
  assert not info['missing'] and not info['width'] and info['ids']==36
 size(360,724)
 ev("language='tl';render()")
 snap('compact')
 ev('next();next()')
 snap('badminton')
 size(412,824)
 ev("language='en';theme='dark';appearance();render()")
 snap('english')
 size(320,568)
 ev('large=true;appearance();render()')
 assert ev('document.documentElement.scrollWidth<=innerWidth')
 ev('localStorage.clear()')
 size(390,800)
 p.reload()
 assert ev("""()=>editions.length===9 && new Set(editions.map(e=>e.base.topic)).size===9 &&
 editions.every(e=>e.lessons.length===2 && e.sources.length===2 &&
 e.sources.every(([book,note])=>bookTitles[book]&&note.length>15) &&
 e.sections.length===3&&e.sections.every(s=>s.title&&s.lines.length>=7)
 && [...e.ending,...e.sections.flatMap(s=>s.lines)].every(t=>t.pause||
 t.length===2&&t.every(v=>v.trim()&&v.split('*').length%2===1)))""")
 # A different short under the same topic should be there when the user returns.
 ev('story=conversations[9];render()')
 mode('long')
 assert ev("story.id==='return' && lengthMode==='long'")
 snap('long-full')
 ev("window.scrollTo(0,820)")
 mode('deep')
 assert ev("Math.abs(scrollY-820)<6")
 mode('short')
 assert ev("story.id==='memory'")
 mode('deep')
 press('#topic')
 press('button:text-is("Family")')
 assert ev("story.id==='lumpia' && lengthMode==='deep'")
 press('#another')
 assert ev("story.id==='pickup' && lengthMode==='deep' && scrollY===0")
 ev("window.scrollTo(0,1090);settings()")
 assert ev("goHome() && scrollY===1090")
 ev("lastDate='yesterday';window.onReturn()")
 assert ev("lengthMode==='deep' && story.id==='pickup' && scrollY===1090")
 assert p.locator('#scenarios button').count()==9
 press('#scenarios button:not([aria-current]) >> nth=0')
 assert ev("lengthMode==='deep' && story.id!=='pickup' && scrollY===0")
 for w,h in [(320,568),(360,720),(412,824),(840,395)]:
  size(w,h)
  report=ev("""()=>{
   const result={issues:[],shortest:999,longest:0,briefest:999,briefmax:0,n:0};
   for(const big of [true,false])for(const l of ['en','tl'])for(const m of ['long','deep']){
    language=l;large=big;theme=big?'dark':'light';appearance();
    changeLength(m);const seen=new Set();
    for(let n=0;n<9;n++){
     render();seen.add(story.topic);
     const words=[...document.querySelectorAll('dd')].map(e=>e.textContent.trim().split(/\\s+/).length).reduce((a,b)=>a+b,0);
     if(m==='deep'){result.shortest=Math.min(words,result.shortest);result.longest=Math.max(words,result.longest);}
     else{result.briefest=Math.min(words,result.briefest);result.briefmax=Math.max(words,result.briefmax);}
     const marks=[...document.querySelectorAll('dd mark')];
     if(marks.length!==(m==='deep'?3:2) || marks.some(v=>!v.parentElement.previousElementSibling.classList.contains('them'))
      ||document.documentElement.scrollWidth>innerWidth||!$('#reference cite').textContent
      ||[...document.querySelectorAll('dd')].some(d=>!d.textContent||/[~*|]/.test(d.textContent))
      || document.querySelectorAll('.chapter').length!==(m==='deep'?3:1)
      || !$('#lengths input[value="'+m+'"]').checked)
      result.issues.push([story.id,l,m,big,marks.length]);
     result.n++;
     next();
    }
    if(seen.size!==9)result.issues.push('repeat');
   }
   return result;
  }""")
  print(w,h,report)
  assert not report['issues'] and report['n']==72
  assert 520<=report['shortest']<=report['longest']<=640
  assert 170<=report['briefest']<=report['briefmax']<=270
 size(412,824)
 ev("large=false;theme='dark';language='en';appearance();story=byTopic('care').base;showHome()")
 screen('night-story')
 ev("window.scrollTo(0,document.body.scrollHeight)")
 screen("night-end")
 print("PASS all extended stories with sources, duration ranges, highlights, sizing, switching and resume")
 if len(sys.argv)>2:
  ev('localStorage.clear()')
  p.goto('about:blank')
  extract(sys.argv[2]);p.goto(url)
  ev("""()=>{story=conversations[10];filter=story.topic;language='en';save(languageKey,'en');
   save(peopleKey,JSON.stringify([{id:'test',name:'Sam',next:'Lunch on Tuesday'}]));render()}""")
  backup=ev('backupData()')
  p.goto('about:blank')
  extract('First-Hello.apk');p.goto(url)
  assert ev("lengthMode==='short'&&story.id==='table'&&filter==='new'&&language==='en'&&archive()[0][0]==='Sam'")
  mode('deep')
  assert ev("story.id==='queue'")
  ev('data=>restorePlus(data)',backup)
  assert ev("view==='settings' && lengthMode==='short'&&story.id==='table'&&archive()[0][0]==='Sam'")
  print('PASS v7.0 upgrade fixture and restore')
 if len(sys.argv)>3:
  p.goto('about:blank')
  extract(sys.argv[3]);p.goto(url)
  ev("""()=>{localStorage.clear(); start(); story=conversations[8];changeLength('deep');
   window.scrollTo(0,1210);savePosition();}""")
  before=ev("JSON.parse(backupData()).data")
  p.goto('about:blank')
  extract('First-Hello.apk');p.goto(url)
  ev('document.fonts.ready')
  assert ev('()=>story.id==="rough" && lengthMode==="deep" && Math.abs(scrollY-1210)<4')
  assert ev("before=>Object.entries(before).every(([k,v])=>localStorage.getItem(k)===v)",before)
  print('PASS v7.1.0 in-place reader state and position')
 size(390,800)
 ev("localStorage.clear();start();story=conversations[8];changeLength('deep')")
 report=ev("""()=>{
  const initial=document.querySelector('#lines');
  const pos=document.querySelector('#rest').getBoundingClientRect().top+window.scrollY;
  window.scrollTo(0,document.body.scrollHeight);
  changeLength('long');
  const longY=scrollY;
  const atEnding=scrollY<=pos && scrollY>pos-innerHeight;
  const turns=[...document.querySelectorAll('dt')];
  const roles=turns.every((dt,i)=>dt.textContent===(i%2?'Them':'You'));
  changeLength('deep');
  const shared=Math.abs(scrollY-longY)<50 && initial===document.querySelector('#lines');
  let writes=0;
  const original=Storage.prototype.setItem;
  Storage.prototype.setItem=function(...args){writes++;return original.apply(this,args)};
  for(let i=0;i<12;i++){settings();goHome()}
  Storage.prototype.setItem=original;
  return {atEnding,roles,shared,same:initial===document.querySelector('#lines'),writes,pos,scrollY,longY}
 }""")
 print(report)
 assert all(report[k] for k in ('atEnding','roles','shared','same')) and not report['writes']
 print('PASS paused dialogue switch, unchanged heading and no repeated position writes')
 ev("""()=>{save(peopleKey,JSON.stringify(Array.from({length:2000},(_,i)=>({
   name:'Test '+i,next:'Lunch on Tuesday',id:String(i)}))));settings()}""")
 press('#phone-lock')
 assert ev("window.lockCalled && $('#phone-lock').disabled")
 ev("window.onLockChanged(true)")
 assert ev("$('#phone-lock').checked && !$('#phone-lock').disabled && view==='settings'")
 press('text=Saved notes')
 assert p.locator('article').count()==24
 ev("$('#options').scrollTop=$('#options').scrollHeight")
 p.locator('article').nth(25).wait_for(state='attached',timeout=2500)
 p.fill('#search','Test 1999')
 assert p.locator('article').count()==1 and 'Test 1999' in p.inner_text('article')
 p.fill('#search','no records like this')
 assert 'No matching notes' in p.inner_text('#content')
 p.fill('#search','')
 assert ev('goHome() && !stopObservingNotes && goHome() && view==="home"')
 print('PASS phone lock callback and large archive paging, search and cleanup')
 ev("localStorage.clear();start();story=conversations[0];render()")
 assert ev("""()=>{
  const restore = Storage.prototype.setItem;
  Storage.prototype.setItem=()=>{throw Error('storage unavailable')};
  next(); changeLength('deep'); next(); changeLength('short');
  Storage.prototype.setItem=restore;
  return story.id==='pair' && document.querySelectorAll("dd").length===5;
 }""")
 print('PASS reader continues when storage writes fail')
 assert not errors,errors
 print('PASS 36 dialogues × 2 languages × 8 viewport sizes')
 b.close()
server.shutdown()
