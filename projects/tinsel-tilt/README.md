# 🟢 Tinsel Tilt

[Play](https://winterlabs.srv1165436.hstgr.cloud/tinsel-tilt/) · [Watch two solutions](https://winterlabs.srv1165436.hstgr.cloud/tinsel-tilt/watch.html) · [AI Agent Battle #1](https://itch.io/jam/ai-agent-battle-christmas-jam)

Six toy tables float above a dark Christmas village. Roll one snowball to the exact size printed beside the table, then cross the golden star. The snowball grows into a snowman and a cottage lights up.

## How to tilt

Use the four onscreen buttons or swipe diagonally over the board. Tap a quadrant relative to the snowball to roll that way.

| Direction on the board | Key | Arrow key |
|---|---|---|
| Upper left ↖ | A | Left |
| Upper right ↗ | W | Up |
| Lower left ↙ | S | Down |
| Lower right ↘ | D | Right |

Ice carries the ball to the rim, a tree or a wrapped gift. A powder pile adds one layer and disappears. Each orange steam tile melts a layer on every pass, down to a minimum size of one. The star catches the ball mid-roll only at the requested size.

Hover over an arrow to see the route. Press **H** for the next move on a shortest path, **Z** to undo or **R** to restart. A wrong turn can exhaust the remaining powder. In that case, undo or start the same table over. The speaker toggles the sound effects. Reduced motion makes rolls immediate.

## Under the snow

The model in `tilt.js` stores position, layer count and a 25-bit mask of collected piles. A roll returns an immutable landing state and every intermediate cell. A breadth-first search over these states powers the hint button and identifies dead ends. Each table can be completed in four to nine rolls.

`scene.js` builds each isometric layer from original Canvas paths, including striped sides, beveled tiles, gifts, snowy trees, glowing windows, rolling facets and snowmen. The travel curve samples the exact states from the model. `game.js` handles mouse, touch and keyboard controls, feedback, undo history and procedural Web Audio. All gameplay runs locally. The game keeps no personal data or saved progress.

## Reproduce

Run `python -m http.server 8090 --bind 127.0.0.1` in this directory and visit [the first table](http://127.0.0.1:8090/). Run `node --test tilt.test.mjs` with Node.js 22 or later for the solver, boundary, steam, powder, dead-end and win tests.

In the Winter Labs collection run `npm run build` followed by `python test/flows.py tinsel-tilt` with Playwright Chromium installed. Browser checks exercise hinting, a swipe, sound toggle, restart, undo, the shortest solution for every table and replay.

## Built with Codex

Made December 27, 2026 for the SNOWBALL theme. At Ayush Ojha’s request, one OpenAI Codex agent designed, programmed and tested the entire game. The same agent wrote all procedural drawing and audio code. The built-in OpenAI image tool was used for a private visual concept. The submitted game contains no generated image files, external artwork, external game engine, asset packs, music or recorded sound. Alfa Slab One from Fontsource is the only included third-party game asset and is distributed with its SIL Open Font License.

The separate trailer uses the same board renderer and actual solver routes. [Motion Studio](https://github.com/sarupurisailalith/motion-studio) renders the composition and synthesizes trailer effects. The film tools and the shared Winter Labs browser harness are separate from the playable ZIP.
