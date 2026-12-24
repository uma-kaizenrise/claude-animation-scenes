# The umbrella that carries a man up

Monsoon wind catches a man's umbrella and he forgets to let go. Four styles are one journey upward, so each style is one leg of it, given in its PROMPT.md. The same man and the same umbrella must be recognisable in all four.

## The man and the umbrella

- An ordinary, slightly round Indian man of about forty, short black hair, small moustache, a mustard yellow shirt, dark trousers rolled up at the ankle, brown sandals. He is invented and is no real person. He holds on with both hands, legs trailing and kicking, surprised first and delighted later.
- A big red umbrella with a curved wooden handle, eight ribs. Red umbrella and mustard shirt are the two colours that carry the film, kept in every style.
- Together about 420 tall and 340 wide in the 720 x 1280 frame, umbrella above him. The outline of a man hanging from an umbrella must read at a glance.

## Joining the legs

Each leg ends with him leaving the way he is going and the next begins with him arriving from below, so the cuts feel like one flight. Wind has a direction, from lower left to upper right.

## Room for the label and captions

Keep two areas calm, with no faces, lettering or main action in them, x 40 to 460 and y 130 to 250 for a label, and x 40 to 680 and y 1000 to 1110 for captions. Texture may run through both.

## The page

- One file, `index.html`, with everything inside it. No network, no outside libraries, no image files. A style that needs real 3D may import three.js from `/tools/three.module.js`.
- It exposes `window.seek(t)`, which draws the whole scene at t seconds, 0 to 4.5, from t alone. Never use requestAnimationFrame, timers, CSS animation, Date or Math.random. Use seeded noise, so the same t always draws the same picture.
- It sets `window.DURATION` to 4.5 and `window.SHEET` to the 12 moments of the check sheet.
- The body has no margin and no scrollbars, and the picture fills 720 x 1280 exactly. Draw canvases at 1.5 times their shown size, so the full size render stays sharp.
- No words in the picture. No brand names or logos.
- When opened in a normal browser with `#play` in the address, it plays by itself in a loop. That is the one place requestAnimationFrame is allowed.
