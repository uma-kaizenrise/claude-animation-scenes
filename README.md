# claude-animation-scenes

Short animated scenes drawn as code by Claude, in Indian folk art styles. This is the free pack from my reel, the scene file, both prompts and the renderer, plus a Claude Code skill that runs the same method on a scene of your own.

<p>
  <img src="media/madhubani.jpg" alt="A pressure cooker whistling, drawn in Madhubani style" width="300">
  <img src="media/gond.jpg" alt="The same pressure cooker whistling, drawn in Gond style" width="300">
</p>

One scene, two styles. A pressure cooker whistles in 4 seconds, in Madhubani on the left and Gond on the right. Both pages hit the same beats at the same moments, so only the style changes.

## What is in it

- `examples/pressure-cooker/SCENE.md` is the scene file. The frame, every object and a beat table timed to the hundredth of a second.
- `styles/madhubani/PROMPT.md` and `styles/gond/PROMPT.md` are the two prompts. The finished `index.html` sits beside each one.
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

Each of the two styles here took nine rounds of that loop.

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
