# The scene, the same for every style

A chai seller's kettle pours one glass of cutting chai, and the stream stretches tall. Nobody is on screen except where a style needs a hand or a figure. The viewer sees it on a phone in a card about 480 px wide for two seconds, so the kettle, the stream and the glass must read at a glance.

## Frame

720 x 1280, portrait, no transparent area. Work in these pixels, whatever the style draws with.

- **Counter.** The stall's wooden counter runs the full width. Its top edge is at y 1040. Below it is the counter front.
- **Glass.** A small ribbed Indian cutting chai glass, centred on x 360, standing on the counter. 200 tall (y 840 to 1040), 150 wide at the rim, 116 at the base. It is the brightest edge in the lower half. Chai shows through it.
- **Kettle.** A round aluminium kettle with a black handle, a lid with a knob and a curved spout on its left. The body is about 270 wide. It lives up and to the right of the glass, so the spout tip sits over the centre of the glass while it pours. It must read as a kettle by its outline alone.
- **Stream.** Chai, a warm milky brown, falling straight down from the spout tip to the surface of the chai in the glass. 16 to 20 wide at the spout, thinning a little as it falls, with a slight wobble.
- **Behind.** A street tea stall, kept quiet. A scalloped awning across the top 130 px, one hanging bulb on the left near x 130, y 330, and a jar of biscuits on the counter at the left near x 120. Nothing busy behind the stream.
- **Word.** The word CHAI once, on a small sign or on the jar. No other words unless the style block asks for them. No brand names.

## Time, 4 seconds

Every style hits the same beats, so clips can be swapped mid shot.

| Seconds | What happens |
|---|---|
| 0.00 to 0.35 | The kettle drops in from the upper right and settles, spout tip at x 360, y 640. The glass is empty |
| 0.35 to 0.55 | The kettle tips 28 degrees toward the glass |
| 0.50 to 0.62 | The stream leaves the spout and reaches the bottom of the glass, with a small splash |
| 0.62 to 2.10 | The chai level rises from empty to 85 percent of the glass, froth on top |
| 0.70 to 1.40 | The pull. While it keeps pouring, the kettle rises so the spout tip goes from y 640 to y 330 and the stream stretches tall. This is the moment of the shot. Ease in and out |
| 1.40 to 2.05 | It holds high, still pouring, the stream wobbling a little |
| 2.05 to 2.25 | The kettle tips back level. The stream lets go of the spout and its tail falls into the glass |
| 2.25 to 2.45 | One last drop falls and lands with a small ripple |
| 2.30 to 4.00 | Steam curls up from the glass and grows. The kettle drifts gently. The bulb sways a little the whole time |

The picture at 3.0 to 4.0 must work as a still, a full glass of chai, steam, the kettle above it.

## Room for the label

In the Short the clip fills a 1080 x 1920 screen and a large number and the style's name sit on the left, over x 40 to 340 and y 420 to 720. Keep that area calm, with no lettering, figure or bright object in it, at any time. The tool draws the page at 1.5 times the size for this, so draw canvases at 1.5 times their shown size where that keeps them sharp.

## The page

- One file, `index.html`, with everything inside it. No network, no outside libraries, no image files. A style that needs real 3D may import three.js from `/tools/three.module.js`.
- It exposes `window.seek(t)`, which draws the whole scene at t seconds from t alone. Never use requestAnimationFrame, timers, CSS animation, Date or Math.random. Use seeded noise, so the same t always draws the same picture.
- The body has no margin and no scrollbars, and the picture fills 720 x 1280 exactly.
- Fonts already on a Mac are fine for hand lettering (Marker Felt, Bradley Hand, Chalkboard SE, Noteworthy). Otherwise draw the letters.
- When opened in a normal browser with `#play` in the address, it plays by itself in a loop. That is the one place requestAnimationFrame is allowed.
