# The piggy bank that breaks

A round Indian clay piggy bank, a gullak, stands on a table. A coin drops in, a mallet hits it, it breaks the way this style's own material would break, coins spill, then everything runs back together and it stands whole. The break is the idea of the film, so spend your effort there. The pieces must be the style's own material, never generic shards.

## Frame, in 720 x 1280

- **Table.** Runs the full width, its back edge at y 930. Plain below.
- **Gullak.** Centred on x 360, about 330 wide and 310 tall, y 640 to 950. A fat round terracotta pot, a small flat foot, a little knob on top, and one dark coin slot across the upper shoulder facing us. A simple band of painted pattern round the belly. It must read as a clay money pot by outline, slot and coin.
- **Coins.** Gold, round, with a raised rim. One falls at the start, about 16 spill out.
- **Mallet.** Small wooden mallet, comes in from the right edge, head about 110 wide. No hand.
- **Behind.** Quiet, in the style's own ground.

## Time, 4.5 seconds

| Seconds | What happens |
|---|---|
| 0.00 to 0.35 | A coin falls from about y 330, turning, and drops through the slot |
| 0.35 to 0.75 | The gullak wobbles once and settles |
| 0.70 to 1.20 | The mallet swings in with a small wind-up. Impact at exactly 1.20 |
| 1.20 to 1.90 | It breaks. Pieces and coins fly out across most of the width. The strongest picture is at 1.5 |
| 1.90 to 2.90 | Coins bounce, roll and settle. Pieces come to rest. The mallet leaves to the right |
| 2.90 to 3.90 | Everything runs back, slowly then fast, pieces and coins fly home and the pot closes |
| 3.90 to 4.50 | Whole again, a small settle. The last frame matches the frame at 0 except for the falling coin, so the film can loop |

## Room for the label and captions

Keep two areas calm, with no faces, lettering or main action in them, x 40 to 460 and y 130 to 250 for a label, and x 40 to 680 and y 1000 to 1110 for captions. Texture may run through both.

## The page

- One file, `index.html`, with everything inside it. No network, no outside libraries, no image files. A style that needs real 3D may import three.js from `/tools/three.module.js`.
- It exposes `window.seek(t)`, which draws the whole scene at t seconds, 0 to 4.5, from t alone. Never use requestAnimationFrame, timers, CSS animation, Date or Math.random. Use seeded noise, so the same t always draws the same picture.
- It sets `window.DURATION` to 4.5 and `window.SHEET` to the 12 moments of the check sheet.
- The body has no margin and no scrollbars, and the picture fills 720 x 1280 exactly. Draw canvases at 1.5 times their shown size, so the full size render stays sharp.
- No words in the picture. No brand names or logos.
- When opened in a normal browser with `#play` in the address, it plays by itself in a loop. That is the one place requestAnimationFrame is allowed.
