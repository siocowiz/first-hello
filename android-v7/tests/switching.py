"""Check variability in the 'Another example' benchmark by alternating builds."""
from pathlib import Path
from statistics import median
from tempfile import TemporaryDirectory
from threading import Thread
from http.server import ThreadingHTTPServer
from functools import partial
import sys

from playwright.sync_api import sync_playwright
from perf import Handler, RATE, VIEWPORT, extract


def compare(apks):
    with TemporaryDirectory() as directory, sync_playwright() as pw:
        httpd = ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=directory))
        Thread(target=httpd.serve_forever, daemon=True).start()
        origin = f"http://127.0.0.1:{httpd.server_port}"
        browser = pw.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
        pages = {}
        for index, apk in enumerate(apks):
            page = browser.new_page(viewport=VIEWPORT)
            session = page.context.new_cdp_session(page)
            session.send("Emulation.setCPUThrottlingRate", {"rate": RATE})
            page.goto(origin + extract(apk, Path(directory) / str(index)))
            page.evaluate("document.fonts.ready")
            page.evaluate("changeLength('deep'); document.body.offsetHeight")
            pages[apk] = page

        samples = {apk: [] for apk in apks}
        for trial in range(8):
            for apk in (apks if trial % 2 == 0 else apks[::-1]):
                samples[apk].extend(pages[apk].evaluate("""()=>{
                    const durations=[];
                    for(let i=0;i<18;i++){
                        const start=performance.now();
                        next();
                        document.body.getBoundingClientRect();
                        durations.push(performance.now()-start);
                    }
                    return durations;
                }"""))
        for apk, values in samples.items():
            print(apk, "samples", len(values), "median ms", round(median(values), 2),
                  "p90 ms", round(sorted(values)[129], 2))
        browser.close()
        httpd.shutdown()


if __name__ == "__main__":
    compare(sys.argv[1:] or ["First-Hello.apk"])
