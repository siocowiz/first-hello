"""Local comparison of trusted APK web assets. No Android boot time is measured."""
import json
import http.server
import functools
import threading
import statistics
import sys
import tempfile
import zipfile
from pathlib import Path

from playwright.sync_api import sync_playwright

# Use fresh browser contexts, alternating the order, to limit cache and thermal bias.
RUNS = 11
RATE = 4
VIEWPORT = {"width": 390, "height": 800}


def extract(apk, folder):
    with zipfile.ZipFile(apk) as package:
        for item in package.namelist():
            if item.startswith("assets/"):
                package.extract(item, folder)
    return f"/{folder.name}/assets/index.html"


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def measure(browser, url, actions):
    page = browser.new_page(viewport=VIEWPORT)
    cdp = page.context.new_cdp_session(page)
    cdp.send("Emulation.setCPUThrottlingRate", {"rate": RATE})
    cdp.send("Network.enable")
    cdp.send("Network.setCacheDisabled", {"cacheDisabled": True})
    page.add_init_script("""window.loadedWithFonts = new Promise(resolve=>window.addEventListener('DOMContentLoaded',async () => {
        document.body.getBoundingClientRect();
        await document.fonts.ready;
        requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(window.readyAt=performance.now())));
    }));""")
    page.goto(url)
    page.evaluate("window.loadedWithFonts")
    assert page.locator("dd").count() == 5
    result = page.evaluate("""()=>({
        'loaded_ms':performance.getEntriesByType('navigation')[0].loadEventEnd,
        'fonts_two_frames_ms':readyAt
    })""")
    if actions:
        result.update(page.evaluate("""async () => {
            // Include synchronous style and layout after each action.
            const sample = (fn, count) => {
                const times=[];
                for(let n=0; n<count; n++){
                    const start=performance.now();
                    fn(n);
                    document.body.getBoundingClientRect();
                    times.push(performance.now()-start);
                }
                return times.sort((a,b)=>a-b)[Math.floor(count/2)];
            };
            const short = sample(next, 36);
            changeLength("deep");
            const deep = sample(next, 18);
            const change = sample(n => changeLength(n%2?"deep":"long"),20);
            const back = sample(()=>{settings();window.goHome();},12);
            const distance = document.body.scrollHeight - innerHeight;
            const frames = [];
            for(let n=0; n<=120; n++){
                frames.push(await new Promise(requestAnimationFrame));
                window.scrollTo(0, distance*n/120);
            }
            const gaps=frames.slice(1).map((t,i)=>t-frames[i]);
            const notes=Array.from({length:2000},(_,i)=>({id:String(i),name:'Test '+i,next:'Lunch next Friday'}));
            localStorage.setItem("firsthello.people.v1",JSON.stringify(notes));
            const options=sample(()=>{settings();window.goHome();},7);
            settings();
            const open=sample(()=>document.querySelector('#content button').click(),1);
            if(!document.getElementById('search'))throw Error("archive did not open");
            const rendered=document.querySelectorAll('article').length;
            const search=sample(i=>{
                const input=document.querySelector('#search');
                input.value=i%2?'Test 17':'Lunch';
                input.dispatchEvent(new Event('input'));
            },9);
            return {short_next_ms:short,deep_next_ms:deep,change_length_ms:change,
                settings_round_trip_ms:back,scroll_gaps_over_33_5ms:gaps.filter(x=>x>33.5).length,
                settings_2000_notes_ms:options,open_2000_notes_ms:open,
                initial_note_elements:rendered,search_2000_notes_ms:search};
        }"""))
    page.context.close()
    return result


def main(paths):
    with tempfile.TemporaryDirectory() as folder, sync_playwright() as pw:
        server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Handler,directory=folder))
        threading.Thread(target=server.serve_forever,daemon=True).start()
        origin=f"http://127.0.0.1:{server.server_port}"
        urls = {apk:origin+extract(apk,Path(folder)/str(i)) for i,apk in enumerate(paths)}
        browser = pw.chromium.launch(executable_path="/usr/bin/chromium",args=["--no-sandbox"])
        stats = {apk:{} for apk in urls}
        for turn in range(RUNS+1):
            for apk in (paths if turn%2 else paths[::-1]):
                result=measure(browser,urls[apk],turn in (2,6,10))
                if turn:
                    for key, val in result.items():
                        stats[apk].setdefault(key,[]).append(val)
        print("Chromium",browser.version,"CPU slowdown",RATE,"x")
        for apk, measures in stats.items():
            print(apk,Path(apk).stat().st_size,"bytes")
            print(json.dumps({key:round(statistics.median(values),2) for key,values in measures.items()}, indent=2))
        browser.close()
        server.shutdown()


if __name__=="__main__":
    main(sys.argv[1:] or ["First-Hello.apk"])
