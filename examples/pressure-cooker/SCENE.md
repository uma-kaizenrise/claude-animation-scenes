# The scene, a pressure cooker whistle, the same for every style

An Indian pressure cooker on a gas stove builds pressure until its whistle lifts and a jet of steam shoots up. No people and no hands. The viewer sees it on a phone, so the cooker, the whistle and the steam jet must read at a glance.

## Frame

720 x 1280, portrait, no transparent area. Work in these pixels, whatever the style draws with.

- **Stove.** A steel gas stove top runs the full width. Its top edge is at y 1040. One burner under the cooker with a ring of small blue flames.
- **Cooker.** A classic aluminium pressure cooker, centred on x 360, sitting on the burner. Body 300 wide, y 800 to 1040, slightly rounded at the base. The lid on top with a long black handle reaching out to the right, and a short black helper handle on the left of the body. It must read as a pressure cooker by its outline alone.
- **Whistle.** The weight sits on the vent at the centre of the lid, its top at about y 740. A small round cap on a short stem.
- **Steam.** White and soft. The jet from the whistle goes straight up, 14 to 18 wide at the vent, widening and breaking into puffs as it rises, its top reaching about y 300 at full whistle.
- **Behind.** A kitchen wall, kept quiet. Plain tiles or a flat wall, a steel ladle hanging from a hook on the right near x 600, y 420, and a round steel spice tin on the stove at the left near x 110. Nothing busy behind the jet.
- **Words.** None.

## Time, 4 seconds

Every style hits the same beats, so clips can be swapped mid shot.

| Seconds | What happens |
|---|---|
| 0.00 to 0.40 | Quiet. Thin wisps of steam curl from the whistle. The flames flicker |
| 0.40 to 1.00 | Pressure builds. The weight starts to jitter, faster and faster, with small puffs escaping at each lift. The cooker trembles a little |
| 1.00 to 1.15 | The weight lifts clear of the vent, about 18 px |
| 1.15 to 1.40 | The jet. Steam shoots straight up from the vent to y 300. This is the moment of the shot. Ease out |
| 1.40 to 2.20 | Full whistle. The weight hovers and rattles, the jet stays tall with a slight wobble, the ladle swings a little from the shake |
| 2.20 to 2.45 | The weight drops back on the vent. The jet cuts at the bottom and its column lets go and rises |
| 2.45 to 4.00 | The released steam drifts up and spreads into a soft cloud that thins. The weight gives two small after-rattles at 2.6 and 2.9. The flames keep flickering, the ladle settles |

The picture at 3.0 to 4.0 must work as a still, the cooker on the flame, a soft cloud of steam above it.

## Room for the label

In the Short the clip fills a 1080 x 1920 screen and a large number and the style's name sit on the left, over x 40 to 340 and y 420 to 720. Keep that area calm, with no lettering, figure or bright object in it, at any time. The tool draws the page at 1.5 times the size for this, so draw canvases at 1.5 times their shown size where that keeps them sharp.

## The page

- One file, `index.html`, with everything inside it. No network, no outside libraries, no image files.
- It exposes `window.seek(t)`, which draws the whole scene at t seconds from t alone. Never use requestAnimationFrame, timers, CSS animation, Date or Math.random. Use seeded noise, so the same t always draws the same picture.
- The body has no margin and no scrollbars, and the picture fills 720 x 1280 exactly.
- When opened in a normal browser with `#play` in the address, it plays by itself in a loop. That is the one place requestAnimationFrame is allowed.
