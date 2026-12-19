# claude-animation-scenes

Short animated scenes drawn as code by Claude. Two scenes and 19 styles so far, a pressure cooker in Indian folk art and a glass of chai in 17 animation styles. This is the free pack from my reels, the scene files, every prompt and the renderer, plus a Claude Code skill that runs the same method on a scene of your own.

<p>
  <img src="media/madhubani.jpg" alt="A pressure cooker whistling, drawn in Madhubani style" width="300">
  <img src="media/gond.jpg" alt="The same pressure cooker whistling, drawn in Gond style" width="300">
</p>

One scene, two styles. A pressure cooker whistles in 4 seconds, in Madhubani on the left and Gond on the right. Both pages hit the same beats at the same moments, so only the style changes.

## The chai stall, 17 styles

<img src="media/chai.jpg" alt="One chai stall pour drawn in 17 animation styles" width="600">

A chai seller's kettle pours one glass of cutting chai, in 17 styles, from dark pixel grunge to papercraft. Same 4 seconds, same beats. These are the animations from my two chai reels.

The styles are `dark-pixel-grunge`, `stick-figure-story`, `paper-cutout-puppet`, `hd-pixel-sprite-3d`, `cardboard-diorama`, `minimal-counter-story`, `hand-puppet-theatre`, `whiteboard-explainer`, `pixel-art`, `limited-animation`, `low-poly-neon-3d`, `woodcut-print`, `sketchnote`, `coloured-shadow-puppetry`, `stop-motion-clay`, `silent-film`, `papercraft`. Each has its `PROMPT.md` and finished `index.html` under `styles/`, and the scene file is `examples/chai/SCENE.md`. The list of styles was inspired by a reel by Ash Harris. The scene, the prompts and the code are my own.

Five of them draw with three.js, which sits in `tools/` under its MIT licence (`tools/THREE-LICENSE.txt`). The renderer uses software WebGL, so they render without a GPU, slowly. The heaviest, stop motion clay, takes a few minutes per frame on a laptop.

## What is in it

- `examples/pressure-cooker/SCENE.md` and `examples/chai/SCENE.md` are the scene files. The frame, every object and a beat table timed to the hundredth of a second.
- `styles/<style>/PROMPT.md` is each prompt, with the finished `index.html` beside it.
- `tools/render.mjs` is the renderer. It turns a page into a check sheet, a single frame or an MP4.
- `.claude/skills/animate-scene/SKILL.md` is the skill.

To watch a style in your browser, open its `index.html` and add `#play` to the end of the address.

## Quick start

You need Claude Code, Node 20.11 or newer and ffmpeg.

1. Clone this repo and run `npm install` inside it. That also fetches a browser for the renderer.
2. Run `node tools/render.mjs clip madhubani`. The clip lands in `out/madhubani.mp4`.
3. Open Claude Code in this folder, type `/animate-scene` and describe your own scene and the styles you want.

## The method

1. Write the scene once, with every beat timed.
2. Write one prompt per style, so the style is the only thing that changes.
3. Let Claude check its own frames, a sheet of 12 moments each round, until it cannot name a fault.
4. Render, frame by frame, so the clip is exact.

Madhubani and Gond took nine rounds each. The 17 chai styles took between 4 and 12.

## Renderer commands

```
node tools/render.mjs sheet madhubani        12 moments on one picture, out/madhubani-sheet.jpg
node tools/render.mjs frame madhubani 1.9    one frame at full size, out/madhubani-1.9.png
node tools/render.mjs clip madhubani         the clip at 720 x 1280 and 30 fps, out/madhubani.mp4
node tools/render.mjs full madhubani         the clip at 1080 x 1920 and 60 fps, out/full/madhubani.mp4
```

The style can be a folder name under `styles/` or the path to any folder in this repo with an `index.html` in it. The renderer blocks every network call and checks that the same moment always draws the same picture.

## Licence

MIT licensed, see [LICENSE](LICENSE).

Made by Uma Shankar Arora. [@usarora](https://www.youtube.com/@usarora) on YouTube and [@usarora.ai](https://www.instagram.com/usarora.ai) on Instagram.
