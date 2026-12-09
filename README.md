# focus-kinetic-typography

An 18-second kinetic typography montage built with **Remotion 4.0.548**. Every visual is drawn in code — no photos, no 3D imports, no external assets beyond the Inter font.

The piece is a scene-by-scene study of type in motion: words jitter, drop, shatter into slices, wrap around a giant ring, and rebuild themselves as logotypes, giant letters and a brick wall of name chips, before cutting to black.

This is an original recreation (content replaced, timeline rebuilt from analysis) inspired by a kinetic-typography clip credited to **@moonyeongboy** on Motion Face. The reference video is not included.

## Specs

| | |
|---|---|
| Composition | `FocusKinetic` |
| Resolution | 1404 × 988 (scenes authored in 702 × 494, scaled 2×) |
| Frame rate | 30 fps |
| Duration | 540 frames / 18.0 s |
| Video | H.264, no audio, ~1.4 MB |

## Run it

```bash
npm install
npx remotion studio src/index.ts          # live preview
npx remotion render src/index.ts FocusKinetic out/FocusKinetic.mp4
npx remotion still src/index.ts FocusKinetic out/frame.png --frame=150
```

`npm run render`, `npm run studio` and `npm run typecheck` are also defined.

## Timeline

| # | Frames | Scene |
|---|--------|-------|
| 1 | 0–30 | Serif `i` + tumbling keycap + italic `m` with jitter/blur |
| 2 | 30–52 | macOS-Finder-style easter egg: folders, photo thumbs, counters, highlighted `flow` pill |
| 3 | 52–78 | Serif *every / thing* stacked, letter bubbles orbit in |
| 4 | 78–138 | Folder drift, black word pills `ALL / YOU / NEED`, giant repeated ring text `flow ·` with a center keycap |
| 5 | 138–171 | Logotype assembly: letters, waveform badge, plus pop, ON AIR stamp |
| 6 | 171–219 | `Every { }` → `Everything` → slice glitch → star flash → black `?` → gray braces + tumbling key |
| 7 | 219–252 | `FL` / `OW` with color settle, keycap drops and lands |
| 8 | 252–297 | Folder burst, giant `RHYTHM / ON LOOP` with sliding white cutout panels, ghost fade to tag |
| 9 | 297–336 | `view` + tumbling keys, giant `W A V E` letters tumble through and fade |
| 10 | 336–357 | `i'm` callback (compressed) |
| 11 | 357–390 | Logotype assembly, reversed letter order |
| 12 | 390–408 | `Every { 😊 }` → `Everything` |
| 13 | 408–447 | *on everyone* + staggered brick wall of fictional name chips |
| 14 | 447–468 | End card `flow:` + small caption |
| 15 | 468–489 | Four lines of small print |
| 16 | 489–540 | Floating keycap + rotating credits, fade to black |

## How it works

- `src/Kinetic.tsx` — picks the active scene from the global frame and renders it inside a 702×494 stage scaled ×2.
- `src/scenes.tsx` — 16 scene components, all timing derived from local frames via `ramp` / eased `track` helpers. No CSS animations, no timers.
- `src/assets.tsx` — every visual primitive is code-drawn: folders, photo thumbnails, keycaps with a fake 3D extrusion, stacked discs, selection pills, circular text (`textPath`), bubbles, badges, smiley, star, name chips.
- `src/theme.ts` — palette, frame constants and easing helpers.
- `src/fonts.tsx` — loads Inter 400–800 woff2 through the FontFace API, gated with `delayRender` / `continueRender` and a 9 s fallback.

## Make it yours

- Change the copy: edit the scene components in `src/scenes.tsx` (all strings are inline).
- Change the palette: `INK`, `PAPER`, `GRAY`, `BLUE`, `PILL_BLUE` in `src/theme.ts`.
- Change the size: `W` / `H` in `src/theme.ts` and the composition in `src/Root.tsx`.
- Change pacing: the `SCENES` array at the bottom of `src/scenes.tsx` defines the cut points.

## Licensing

- Code: MIT (see `LICENSE`).
- Inter font: SIL Open Font License 1.1, see `public/fonts/LICENSE-Inter.txt`.
- Motion inspiration: a kinetic typography piece credited to @moonyeongboy on Motion Face; this repository contains only original code and substituted content.
