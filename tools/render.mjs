// Draws an animated page frame by frame, so every clip is exact and repeatable.
//
//   node tools/render.mjs sheet <style>         one picture of 12 moments, out/<name>-sheet.jpg, also kept in out/rounds/<name>/
//   node tools/render.mjs frame <style> <sec>   one full size frame, out/<name>-<sec>.png
//   node tools/render.mjs clip <style>          the clip at 30 fps, out/<name>.mp4
//   node tools/render.mjs full <style>          the clip at 1.5 times the size and 60 fps, out/full/<name>.mp4
//   node tools/render.mjs fullframe <style> <sec>  one frame at 1.5 times the size, out/full/<name>-<sec>.png
//
// Add --gpu to draw with this machine's own graphics chip, much faster for the 3D styles.
//
// <style> is a folder name under styles/ (madhubani) or any folder in this repo that holds an index.html
// (scenes/kite/gond). The page must expose window.seek(t), which draws the scene at t seconds from t alone
// and may return a promise. It may also set window.DURATION (seconds, 4 when missing) and window.SHEET
// (the 12 moments of the check sheet, spread evenly when missing). The page is drawn at 720 x 1280.
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { spawnSync } from "node:child_process"; import { createHash } from "node:crypto";
import puppeteer from "puppeteer";

const ROOT = path.resolve(import.meta.dirname, "..");
const GPU = process.argv.includes("--gpu"), [cmd, style, at] = process.argv.slice(2).filter((x) => x !== "--gpu");
const COMMANDS = ["sheet", "frame", "clip", "full", "fullframe"];
const usage = (why) => { console.error((why ? why + "\n" : "") + "Use node tools/render.mjs sheet|frame|clip|full|fullframe <style> [seconds] [--gpu]"); process.exit(1); };
if (!COMMANDS.includes(cmd) || !style) usage();
if (cmd.endsWith("frame") && !Number.isFinite(Number(at))) usage("frame needs the second to draw, for example 1.5");

// Find the page. A path inside the repo wins, then a folder under styles/.
const inRepo = (p) => p === ROOT || p.startsWith(ROOT + path.sep);
const asPath = path.resolve(ROOT, style), asStyle = path.join(ROOT, "styles", style);
const DIR = [asPath, asStyle].find((d) => inRepo(d) && fs.existsSync(path.join(d, "index.html")));
if (!DIR) usage("No index.html found in " + style + " or styles/" + style);
const NAME = path.relative(ROOT, DIR).split(path.sep).filter((p, i) => !(i === 0 && (p === "styles" || p === "scenes"))).join("-");
const PAGE = "/" + path.relative(ROOT, DIR).split(path.sep).map(encodeURIComponent).join("/") + "/index.html";

if (spawnSync("ffmpeg", ["-version"]).error) usage("ffmpeg is not installed or not on the PATH. Install it first (brew install ffmpeg on a Mac).");

const W = 720, H = 1280, FULL = cmd.startsWith("full"), FPS = FULL ? 60 : 30, OUT = path.join(ROOT, "out");
fs.mkdirSync(path.join(OUT, FULL ? "full" : ""), { recursive: true });

// A tiny local server for the repo folder, so the page loads over http and nothing else is reachable.
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".json": "application/json" };
const server = http.createServer((q, r) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(q.url, "http://x").pathname));
  if (!inRepo(p) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "content-type": TYPES[path.extname(p)] || "application/octet-stream" }); fs.createReadStream(p).pipe(r);
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const base = "http://127.0.0.1:" + server.address().port, t0 = Date.now();
// Software WebGL (SwiftShader), so the pages that draw with WebGL or three.js render the same on any machine, with or without a GPU. --gpu uses the real one instead.
const browser = await puppeteer.launch({ headless: "shell", protocolTimeout: 900000, args: ["--hide-scrollbars", "--use-gl=angle", "--ignore-gpu-blocklist", ...(GPU ? (process.platform === "darwin" ? ["--use-angle=metal"] : []) : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"])] });
let bad = 0;
try {
  // For full screen use a Short puts its own label on the left, so a page may drop a note that would sit there when CLEAN is set.
  const page = await browser.newPage(); if (FULL) await page.evaluateOnNewDocument("window.CLEAN = true");
  await page.setViewport({ width: W, height: H, deviceScaleFactor: FULL ? 1.5 : 1 });
  await page.setRequestInterception(true);
  page.on("request", (q) => q.url().startsWith(base) || /^(data|blob):/.test(q.url()) ? q.continue() : (bad++, console.error("BLOCKED network " + q.url()), q.abort()));
  page.on("pageerror", (e) => { bad++; console.error("PAGE ERROR " + e.message); });
  page.on("console", (m) => { if (m.type() === "error" && !/favicon/.test(m.location()?.url || "")) { bad++; console.error("CONSOLE " + m.text()); } });
  page.setDefaultTimeout(600000);
  await page.goto(base + PAGE, { waitUntil: "load", timeout: 600000 });
  await page.waitForFunction("typeof window.seek === 'function'", { timeout: 600000 });

  const meta = await page.evaluate(() => ({ d: window.DURATION, s: window.SHEET }));
  const DUR = Number(meta.d) > 0 ? Number(meta.d) : 4;
  let SHEET = Array.from({ length: 12 }, (_, i) => +(i * DUR / 12).toFixed(2));
  if (Array.isArray(meta.s) && meta.s.length === 12 && meta.s.every((x) => Number.isFinite(x) && x >= 0 && x <= DUR)) SHEET = meta.s;
  else if (meta.s !== undefined) console.error("window.SHEET should be 12 times between 0 and " + DUR + ", using an even spread instead");

  const shot = async (t) => { await page.evaluate(async (x) => { await document.fonts.ready; await window.seek(x); }, t); return Buffer.from(await page.screenshot({ type: "png" })); };
  const sha = (b) => createHash("sha1").update(b).digest("hex");
  // The same t must always draw the same picture, even after other frames were drawn in between.
  const probe = +(DUR * 0.375).toFixed(2);
  const a = sha(await shot(probe)); await shot(DUR * 0.8); await shot(DUR * 0.025); const b = sha(await shot(probe));
  if (a !== b) { bad++; console.error("NOT REPEATABLE, seek(" + probe + ") drew two different pictures. Draw everything from t alone, with seeded randomness, and reset the drawing state every frame"); }

  const tmp = fs.mkdtempSync(path.join(OUT, ".tmp-"));
  const ff = (...x) => { const r = spawnSync("ffmpeg", ["-v", "error", "-y", ...x], { stdio: "inherit" }); if (r.status) throw new Error("ffmpeg failed"); };
  let file;
  try {
    if (cmd.endsWith("frame")) { file = path.join(OUT, FULL ? "full" : "", NAME + "-" + at + ".png"); fs.writeFileSync(file, await shot(Number(at))); }
    else {
      const times = cmd === "sheet" ? SHEET : Array.from({ length: Math.round(FPS * DUR) }, (_, i) => i / FPS);
      for (let i = 0; i < times.length; i++) fs.writeFileSync(path.join(tmp, String(i).padStart(4, "0") + ".png"), await shot(times[i]));
      file = path.join(OUT, FULL ? "full" : "", NAME + (cmd === "sheet" ? "-sheet.jpg" : ".mp4"));
      if (cmd === "sheet") {
        ff("-i", tmp + "/%04d.png", "-vf", "scale=360:-1,tile=6x2:padding=8", "-frames:v", "1", "-q:v", "2", file);
        // Every round's sheet is kept, so the rounds can be compared later.
        const rd = path.join(OUT, "rounds", NAME); fs.mkdirSync(rd, { recursive: true });
        const n = fs.readdirSync(rd).filter((f) => f.startsWith("sheet-")).length + 1;
        const keep = path.join(rd, "sheet-" + String(n).padStart(2, "0") + ".jpg"); fs.copyFileSync(file, keep);
        console.log("moments " + times.join(", ") + "\nkept as " + path.relative(ROOT, keep));
      } else ff("-framerate", String(FPS), "-i", tmp + "/%04d.png", "-c:v", "libx264", "-crf", "14", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", file);
    }
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  console.log(path.relative(ROOT, file) + "  " + ((Date.now() - t0) / 1000).toFixed(1) + " s" + (bad ? "  WITH " + bad + " PROBLEMS" : "  clean"));
} finally { await browser.close(); server.close(); }
process.exit(bad ? 1 : 0);
