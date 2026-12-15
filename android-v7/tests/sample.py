"""Typeset the first original five-minute dialogue from our locally built APK."""
import zipfile, json, base64, subprocess, html
from playwright.sync_api import sync_playwright
apk=zipfile.ZipFile('First-Hello.apk')
def asset(name): return apk.read('assets/'+name)
def graphic(name):
 return 'data:image/svg+xml;base64,'+base64.b64encode(asset('brand/'+name+'.svg')).decode()
def mark(text):
 parts=text.split('*')
 return ''.join('<mark>'+html.escape(part)+'</mark>' if i%2 else html.escape(part) for i,part in enumerate(parts))
script=asset('conversations.js')+asset('stories.js')+b'\nconsole.log(JSON.stringify([editions[0], details.return]))'
scene,hints=json.loads(subprocess.check_output(['node'],input=script))
fonts='\n'.join(asset('brand.css').decode().splitlines()[:2])
pages=''
guides=[
 ('Ask about the people','“What did you miss?” gives them a choice. They mention friends. The next question follows that detail to a particular person.','Talk','Alison Wood Brooks','https://www.talkstudios.com/talk-approach'),
 ('Notice the change in tone','A funny story turns tender. Acknowledging Jay’s gesture gives your friend room to say what worried them.','Supercommunicators','Charles Duhigg','https://charlesduhigg.com/tools/'),
 ('Bring the joke back','Asking how many players they have brings back the earlier joke. Now they get to say they want you there.','Talk','Alison Wood Brooks','https://www.talkstudios.com/talk-approach')]
for lang in range(2):
 index=0
 for i,block in enumerate(scene['sections']):
  title,body,book,author,url=guides[i]
  rows=''
  for pair in (([] if i else scene['base']['lines'])+block['lines']):
   text=pair[lang]
   if index==hints[0]:text=text.replace(hints[lang+1],'*'+hints[lang+1]+'*')
   who='Them' if index%2 else 'You'
   rows+=f'<div class="{who}"><b>{who}</b><p>{mark(text)}</p></div>'
   index+=1
  label='English' if lang else 'Taglish'
  pages+=f'''<section><header><img src="{graphic('lockup')}"><small>{label} &nbsp; / &nbsp; 5 min</small></header>
   <div class="title"><h1>{block["title"]}</h1><img src="{graphic('01-call-and-response')}"></div>
   <main>{rows}</main>
   <aside><h2>{title}</h2><p>{body}</p><a href="{url}">Inspired by <strong>{book}</strong> by {author} ↗</a></aside>
   <footer>First Hello &nbsp; · &nbsp; Catching up <span>{label} &nbsp; {i+1} / 3</span></footer></section>'''
css="""
*{box-sizing:border-box}
@page{size:700px 1140px;margin:0}
body{margin:0;color:#1E2A4A;font:19px DM;-webkit-print-color-adjust:exact}
section{padding:34px 44px 25px;width:700px;height:1140px;background:#fffaef;break-after:page;display:flex;flex-direction:column}
header,footer,.title{display:flex;align-items:center;justify-content:space-between}
header img{width:171px}
small{font-weight:620;color:#10635c}
.title{margin:21px 0}
.title img{width:156px}
h1,h2{margin:0;letter-spacing:-.035em;font:560 39px/1.1 Fraunces}
h2{font-size:24px;color:#10635c}
main{display:flex;flex-direction:column;flex:1;justify-content:space-evenly;gap:5px}
main div{display:grid;grid-template-columns:65px 1fr;align-items:baseline}
p{margin:0;line-height:1.32;letter-spacing:-.006em}
b{font-size:15px;color:#536072}
.You b{color:#10635c}
.You p{font-weight:590}
mark{color:inherit;font-weight:640;background:linear-gradient(transparent 60%,#ffe297 60%, #ffe297 94%,transparent 94%)}
aside{background:#d9eee4;border-radius:18px;padding:17px 23px;margin:24px 0 17px;font-size:17px}
aside p{margin:6px 0 8px}
a{color:#10635c;font-size:15px;text-underline-offset:3px}
footer{color:#536072;font-size:14px;font-weight:600}
"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page()
 p.set_content('<!doctype html><meta charset="utf-8"><title>First Hello — Catching up</title><style>'+fonts+css+'</style>'+pages)
 p.evaluate('document.fonts.ready')
 measure=p.evaluate("""()=>[...document.querySelectorAll("section")].map(s=>{
 const m=s.querySelector("main"),f=s.querySelector("footer");
 let size=20;
 while(f.getBoundingClientRect().bottom>s.getBoundingClientRect().bottom-24 && size>14)m.style.fontSize=(size-=.25)+"px";
 return [getComputedStyle(m).fontSize,Math.round(f.getBoundingClientRect().bottom-s.getBoundingClientRect().top)];
 })""")
 print('PDF text sizes, footer positions',measure)
 assert all(y<=1117 and float(sz[:-2])>=16 for sz,y in measure)
 p.pdf(path='Catching-up.pdf',print_background=True,prefer_css_page_size=True,tagged=True)
 b.close()
