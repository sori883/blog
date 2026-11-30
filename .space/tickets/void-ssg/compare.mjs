// 使い方: playwright・pixelmatch・pngjsを入れたフォルダで bun compare.mjs <基準のdist> <新しいdist> <出力先>
// 2つの静的サイトを/x→x.htmlの規則で配信し、各ページを2つの幅で撮って画素の差を数える。
import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const [baseDir, newDir, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const serve = (dir, port) =>
  Bun.serve({
    port,
    fetch(req) {
      let p = decodeURIComponent(new URL(req.url).pathname);
      for (const c of [
        p,
        p + ".html",
        path.join(p, "index.html"),
        p === "/" ? "/index.html" : null,
      ]) {
        if (!c) continue;
        const f = path.join(dir, c);
        if (existsSync(f) && !f.endsWith("/"))
          try {
            return new Response(readFileSync(f), { headers: { "content-type": Bun.file(f).type } });
          } catch {}
      }
      return new Response("not found", { status: 404 });
    },
  });
serve(baseDir, 4101);
serve(newDir, 4102);
const pages = ["/", "/about", "/write", "/write/ipa-sa-r1-pm2"];
const widths = [1280, 390];
const browser = await chromium.launch();
let failed = false;
for (const width of widths)
  for (const page of pages) {
    const shots = [];
    for (const port of [4101, 4102]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const tab = await ctx.newPage();
      await tab.route(/googletagmanager|google-analytics/, (r) => r.abort());
      await tab.goto(`http://localhost:${port}${page}`, { waitUntil: "networkidle" });
      await tab.evaluate(() => document.fonts.ready);
      shots.push(PNG.sync.read(await tab.screenshot({ fullPage: true })));
      await ctx.close();
    }
    const [a, b] = shots;
    const name = `${width}${page.replaceAll("/", "_")}`;
    if (a.width !== b.width || a.height !== b.height) {
      console.log(`${name}\tsize differs ${a.width}x${a.height} vs ${b.width}x${b.height}`);
      writeFileSync(`${out}/${name}-base.png`, PNG.sync.write(a));
      writeFileSync(`${out}/${name}-new.png`, PNG.sync.write(b));
      failed = true;
      continue;
    }
    const diff = new PNG({ width: a.width, height: a.height });
    const n = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.1 });
    console.log(`${name}\tdiff pixels ${n}`);
    if (n) {
      failed = true;
      writeFileSync(`${out}/${name}-diff.png`, PNG.sync.write(diff));
      writeFileSync(`${out}/${name}-base.png`, PNG.sync.write(a));
      writeFileSync(`${out}/${name}-new.png`, PNG.sync.write(b));
    }
  }
await browser.close();
process.exit(failed ? 1 : 0);
