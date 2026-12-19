---
name: animate-scene
description: Turns a scene someone describes into short animated clips drawn as code, in one style or several. Writes a SCENE.md with the frame, every object and a beat table timed to the hundredth of a second, builds one self-contained index.html per style with window.seek(t), renders a check sheet of 12 moments, looks at it, fixes what it sees and repeats until no fault can be named, then renders the MP4. Use when someone says "/animate-scene", "animate this scene", "make this scene in Madhubani and Gond", "build a style for my scene", or describes a short moment they want animated in a named art style.
---

# Animate a scene

One scene, written once. One page per style, each drawn as code. Claude checks its own frames until it cannot name a fault, then renders.

The renderer is `tools/render.mjs` in this repo. It needs `npm install` (which fetches its own browser) and ffmpeg. If you are working in another folder, copy `tools/` and `package.json` into it first.

## Where things go

```
scenes/<scene>/SCENE.md              the scene, the same for every style
scenes/<scene>/<style>/PROMPT.md     what the style looks like and how it moves
scenes/<scene>/<style>/index.html    the page, everything inside one file
scenes/<scene>/<style>/LOG.md        every round, what was wrong and what changed
out/                                 sheets, frames and clips (not committed)
```

`examples/pressure-cooker/SCENE.md` and `styles/madhubani` and `styles/gond` are a finished example. Read them before writing your own.

## 1. Write SCENE.md

Ask for anything you cannot settle yourself, such as the moment, the length or the styles. Then write the scene so two people building from it would hit the same beats.

- **Opening paragraph.** What happens, who is in it and who is not, and what must read at a glance on a phone.
- **Frame.** The size in pixels (720 x 1280 portrait by default) and every object with its position, its size and what it must read as. Say what stays quiet behind the action. Say whether there are words (usually none).
- **Time.** A beat table, start and end in seconds to the hundredth, one line per beat, saying what moves and how it eases. Name the moment of the shot. Every style hits the same beats, so clips can be swapped mid shot.
- **The still.** Which stretch of time must also work as a still picture.
- **Room for a label** if the clip will sit under titles. Name the area that stays calm at every moment.
- **The page.** Copy these rules in.
  - One file, `index.html`, with everything inside it. No network, no outside libraries, no image files.
  - It exposes `window.seek(t)`, which draws the whole scene at t seconds from t alone. Never use requestAnimationFrame, timers, CSS animation, Date or Math.random. Use seeded noise, so the same t always draws the same picture.
  - It sets `window.DURATION` to the length in seconds and `window.SHEET` to 12 moments for the check sheet, picked from the beat table so every beat is seen (the start, the build, the moment of the shot, the release, the still).
  - The body has no margin and no scrollbars, and the picture fills the frame exactly.
  - Opened in a browser with `#play` in the address, it plays by itself in a loop. That is the one place requestAnimationFrame is allowed.

## 2. Write one PROMPT.md per style

Start with "Build the scene in scenes/<scene>/SCENE.md as one animated page in this style." Then describe the style in plain words. Its line, its fill and pattern, its palette, its ground. How each key object looks in it (the main object, the effect, the background). How motion reads in it, for example patterns that stay crisp, dots that travel along a band. Say what it must not turn into, especially a style that sits close to it. Say no border round the picture unless the style needs one.

## 3. Build the page

Read SCENE.md and PROMPT.md, then write `index.html`. Canvas 2D is enough for most styles. Draw what never moves once into its own layer, and draw everything that moves from t alone. Draw canvases at the device pixel ratio, so the full size render stays sharp.

## 4. Check, fix, repeat

Each round, in order.

1. Run `node tools/render.mjs sheet scenes/<scene>/<style>`. It must print "clean". It reports page errors, blocked network calls, and NOT REPEATABLE when the same t draws two different pictures.
2. Open `out/<scene>-<style>-sheet.jpg` and look at it. Every round's sheet is also kept in `out/rounds/`.
3. Write the round in LOG.md under "What was wrong" and "What I changed". Also note what was fine, so it is not broken next round.
4. Fix, and go again.

How to look.

- **Say what each frame reads as to a stranger.** Not "the steam is off" but "the jet reads as a lollipop", "the cloud reads as a bunch of grapes", "the pot reads as a stock pot". A thing that reads as something else is a fault, even when it was drawn as asked.
- **Check every beat at its time.** Does the action start, peak and end where the beat table says.
- **Check the main object by its outline alone.** If it could be another object, add the parts that make it what it is, and make them big enough to see on a phone.
- **Check the style.** Is it clearly this style and not its neighbour. Does it use the palette the prompt names. Does any part look like a clean vector drawing instead of the style.
- **Check the calm areas** at every moment, and the edges of the frame.
- **Take close frames.** `node tools/render.mjs frame scenes/<scene>/<style> 2.45` draws one moment at full size. Faults like a missing outline, a stray dot or a pocket of ink are too small to see on the sheet. Look at a close frame of the busiest moments every round or two.
- **Look at the still** as if it were the only picture anyone sees.

When to stop. Only when you look at the sheet and the close frames and cannot name a fault. Write that round in LOG.md as "No fault I can name", with what each beat now shows. If the same fault survives three rounds, change how the thing is drawn instead of tuning its numbers.

## 5. Render

```
node tools/render.mjs clip scenes/<scene>/<style>     out/<scene>-<style>.mp4, 720 x 1280 at 30 fps
node tools/render.mjs full scenes/<scene>/<style>     out/full/<scene>-<style>.mp4, 1080 x 1920 at 60 fps
```

Open the clip and watch it once before handing it over.

## Several styles

Build each style on its own, with the same SCENE.md. If you can start subagents, give each one style, its PROMPT.md, SCENE.md and this file, and run them side by side. Each one owns its own folder.

## Lessons from the builds

- Reset the drawing state at the start of every frame (`ctx.reset()` then the transform), or a line cap or dash left over from the last frame changes a few pixels and the page stops being repeatable.
- If the same t still gives different pixels, make the canvas with `getContext("2d", { willReadFrequently: true })`, which draws on the CPU and gives the same pixels every time.
- Pattern marks start new paths. Draw the shape's path again before stroking its outline, or the outline strokes only the last mark.
- Steam, smoke and clouds drawn as separate circles read as bubbles or grapes. Draw them as one shape, all the outlines first and then all the fills, so only the outer edge is outlined.
- A rising column with a ball on top reads as a lollipop. Let it widen and break into puffs that touch.
- Small things vanish on a phone. Handles, flames and weights usually need to be bigger than feels right.
- Anything that has shrunk to nothing should stop drawing, or its outline leaves a stray dot.
