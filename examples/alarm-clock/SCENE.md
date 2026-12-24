# The alarm that gets snoozed four times

An old twin bell alarm clock on a table rings, gets angrier than the last time, does one impossible thing, and is snoozed. Four styles are four snoozes, at 6:00, 6:05, 6:10 and 6:15, so each style has its own time on the dial and its own impossible thing, given in its PROMPT.md. The clock has moods but no face.

## Frame, in 720 x 1280

- **Table.** Runs the full width, its edge at y 930.
- **Clock.** Centred on x 360. Round body 330 across, centre y 720, two short splayed feet on y 930. Two domed bells on top with a small hammer between them and a carry loop above, top at about y 480. White dial with 12 numerals or ticks, thick black hour and minute hands showing exactly the time in PROMPT.md, drawn correctly (at 6:00 the hour hand points straight down and the minute hand straight up. At 6:05, 6:10 and 6:15 the minute hand points at 1, 2 and 3 and the hour hand has moved just past 6). It must read as an old alarm clock by outline.
- **Snooze button.** A fat round button in front of the loop, on top of the body.
- **Behind.** Quiet, early morning.

## Time, 4.5 seconds, unless PROMPT.md changes it

| Seconds | What happens |
|---|---|
| 0.00 to 0.35 | Already trembling, the second hand ticks |
| 0.35 to 1.40 | It rings. The hammer beats the bells, the whole clock shakes harder and harder and hops on its feet |
| 1.40 to 2.90 | The impossible thing. The strongest picture is at 1.9 |
| 2.90 to 3.90 | It all comes back together |
| 3.90 to 4.10 | The snooze button is pressed down by itself with a clear squash, and everything stops dead |
| 4.10 to 4.50 | Silence, one last tiny tremble of a bell |

## Room for the label and captions

Keep two areas calm, with no faces, lettering or main action in them, x 40 to 460 and y 130 to 250 for a label, and x 40 to 680 and y 1000 to 1110 for captions. Texture may run through both.

## The page

- One file, `index.html`, with everything inside it. No network, no outside libraries, no image files. A style that needs real 3D may import three.js from `/tools/three.module.js`.
- It exposes `window.seek(t)`, which draws the whole scene at t seconds, 0 to 4.5, from t alone. Never use requestAnimationFrame, timers, CSS animation, Date or Math.random. Use seeded noise, so the same t always draws the same picture.
- It sets `window.DURATION` to 4.5 and `window.SHEET` to the 12 moments of the check sheet.
- The body has no margin and no scrollbars, and the picture fills 720 x 1280 exactly. Draw canvases at 1.5 times their shown size, so the full size render stays sharp.
- No words in the picture. No brand names or logos.
- When opened in a normal browser with `#play` in the address, it plays by itself in a loop. That is the one place requestAnimationFrame is allowed.
