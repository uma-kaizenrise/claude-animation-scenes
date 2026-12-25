# The cut kite

A girl's kite is cut in a rooftop kite fight on a windy January day in an old Indian city, and it comes back to her. Four styles are one story, so each style is one leg of it, given in its PROMPT.md. The same kite, and the same girl where she is seen, must be recognisable in all four.

## The kite, the girl and the rival

- **Her kite.** An Indian fighter kite, a patang. A diamond standing on its point, slightly wider than tall, with a gently bowed cross spar, a straight centre spar and a small triangular tail fin at the bottom point. Bright orange, #EF4209, with one cream band across the lower third and a cream round spot near the top. No long ribbon tail, that is a Western kite. About 210 wide in the 720 x 1280 frame unless the prompt says otherwise. Its paper flexes in the wind.
- **The girl.** About ten, invented, no real person. Two black plaits with white ribbons, warm brown skin, a teal kurta with full sleeves, a brass bangle on the left wrist. She holds the string with both hands. Teal girl and orange kite carry the film.
- **The rival.** The same kind of kite in black with one white eye-shaped spot on each side. Seen only in anime, and as a distant kite elsewhere.
- **String.** Thin, always under believable tension or slack, with a curve. It joins the kite at its bridle, a small V in front.

## Joining the legs

The film opens each new style through a kite shaped window centred on her kite. So in the first half second and in the last half second of every leg, her kite's centre is at x 400, y 500, upright, tilted about 8 degrees to the right, 210 wide, with only a small flutter there. The exceptions are the first half second of leg one and the last half second of leg four, given in their prompts. Wind blows from lower left to upper right.

## Room for the label and captions

Keep two areas calm, with no faces, lettering or main action in them, x 40 to 460 and y 130 to 250 for a label, and x 40 to 680 and y 1000 to 1110 for captions. Texture may run through both.

## The page

- One file, `index.html`, with everything inside it. No network, no outside libraries, no image files. A style that needs real 3D may import three.js from `/tools/three.module.js`.
- It exposes `window.seek(t)`, which draws the whole scene at t seconds from t alone. Never use requestAnimationFrame, timers, CSS animation, Date or Math.random. Use seeded noise, so the same t always draws the same picture. WebGL needs `preserveDrawingBuffer: true`.
- It sets `window.DURATION` to the length given in its PROMPT.md and `window.SHEET` to the 12 moments of the check sheet.
- The body has no margin and no scrollbars, and the picture fills 720 x 1280 exactly. Draw canvases at 1.5 times their shown size, so the full size render stays sharp.
- No words in the picture. No brand names or logos.
- When opened in a normal browser with `#play` in the address, it plays by itself in a loop. That is the one place requestAnimationFrame is allowed.
