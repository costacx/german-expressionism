# Mini manual

## 1. Paint your first nightmare

Copy the `assets` folder, and replace `scene.js` with this:

```js
import { run, ease, ramp, pop, sway } from './stage.js';
import { flat, stroke, pane, spikes, shade, light, at, piece, stand, word, iris } from './paint.js';

// 1. the scenery. Every shape is a list of corners, and no line is vertical
const sky = () => piece('sky', 0, 0, 720, 1280, () => {
  flat([[-10, -10], [730, -10], [730, 1290], [-10, 1290]], 30, 84, 1.2, { edge: 0 });
  flat(spikes(610, 420, 9, 90, 90, 0.3, 0.55), 245, 200, 1, { edge: 0 });                       // the moon
});
const hill = () => piece('hill', 0, 800, 720, 480, () => {
  flat([[-10, 1010], [200, 930], [330, 960], [560, 900], [730, 990], [730, 1290], [-10, 1290]], 30, 14, 0.4);
  flat([[318, 962], [432, 950], [360, 1040], [560, 1110], [300, 1290], [40, 1290], [330, 1120], [250, 1040]], 235, 170, 1.4); // the path
});
const house = () => piece('house', 90, 300, 560, 680, () => {
  flat([[190, 960], [150, 600], [420, 560], [470, 950]], 120, 60, 1.5);                             // front
  flat([[470, 950], [420, 560], [540, 500], [600, 900]], 40, 20, 1.5);                              // side, in the dark
  flat([[110, 630], [250, 330], [440, 580]], 22, 10); flat([[440, 580], [250, 330], [400, 350], [580, 510]], 50, 24); // roof
  flat([[440, 470], [452, 340], [500, 330], [496, 500]], 90, 50);                                   // chimney
  pane([[190, 660], [258, 640], [270, 740], [206, 752]], 240, 2, 2); pane([[330, 630], [396, 640], [400, 720], [340, 730]], 20, 2, 2);
});
// 2. the door: k goes from 0, closed, to 1, open
const door = (k) => { flat([[318, 962], [300, 790], [372, 764], [432, 950]], 255, 235, 1); at(318, 962, () => flat([[0, 0], [-18, -172], [54, -198], [114, -12]], 34, 16, 1.4), { sx: 1 - 0.85 * k }); };

// 3. the story: the house stands up, the door opens, and the light comes out with points
function draw(t) {
  const k = ease(ramp(t, 1.3, 0.8));
  at(360, 700, () => at(-360, -700, () => {
    sky(); hill(); stand(pop(t, 0.3, 0.5), 350, 960, house);
    if (t > 0.8) door(k);
    if (k > 0) { light(360, 870, 330 * k, 0.8); flat(spikes(372, 1090, 9, 330 * k, 150 * k, 0.2), 250, 210, 1); }
    if (t > 1.9) shade([[352, 960], [398, 956], [470, 1090], [560, 1230], [380, 1250], [372, 1090]], 0.85 * ramp(t, 1.9, 0.4), 4);  // whose shadow is it?
  }), { r: 0.012 * sway(t, 3), s: 1.05 });
  if (t > 2.4) at(360, 200, () => { word('one hour', 0, 0, 130, { edge: 22 }); word('to get out', 0, 110, 100, { edge: 20 }); }, { s: pop(t, 2.4, 0.3), r: -0.05 });
  if (t < 0.5) iris(360, 760, 1500 * ease(ramp(t, 0, 0.5)), t);
}
run({ draw, dur: 5, sounds: [[0, 'film', 0.8], ...[33, 45, 51].map((n) => [0.3, 'organ', 0.8, n]), [1.3, 'bow', 0.7, 57], [1.6, 'bow', 0.7, 63], ...[32, 44, 53, 59].map((n) => [2.4, 'organ', 1, n]), [2.4, 'thud', 1], ...[0, 1, 2, 3].map((i) => [3.3 + i * 0.4, 'step', 0.5])] });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.3 0.6 1.6 4.6`. Render it: `python3 scripts/capture.py FOLDER video`.

The picture is always 720 wide and 1280 tall, with (0, 0) at the top left. Shapes are lists of corners, such as `[[10, 10], [200, 24], [180, 90]]`. Angles are in radians, and greys go from 0, black, to 255, white.

## 2. The tools

**Painting**

| Tool | What it does |
|---|---|
| `flat(corners, a, b, direction, {edge, vary, dry})` | a painted shape that goes from grey `a` to grey `b`. `edge`: outline, 0 for none. `vary`: how rough the brush is |
| `stroke(corners, width, grey)` | a brush line, thick and thin |
| `pane([four corners], light, across, down)` | a crooked window. `light`: 240 lit, 20 dark |
| `word(text, x, y, size, {v, wild, edge})` | letters that do not stand straight. `v`: grey. `edge`: black outline |

**Light and shadow**

| Tool | What it does |
|---|---|
| `spikes(x, y, points, a, b, turn, depth)` | gives you the corners of a light with points, `a` wide and `b` tall. Paint it with `flat` |
| `light(x, y, radius, amount)` | a glow |
| `shade(shape, dark, blur)` | a shadow. It takes corners or an SVG path |
| `gleam(corners)` | a hole in a shadow: its eyes and its teeth |
| `iris(x, y, radius, turn)` | everything black but for a hole with points |

**The set**

| Tool | What it does |
|---|---|
| `piece(name, x, y, w, h, () => { … })` | paints something once, and keeps it. The box must hold all of it. Each name is one drawing |
| `stand(k, x, y, () => { … }, side)` | stands a piece up from its foot. `k`: 0 lying to 1 standing |
| `at(x, y, () => { … }, {r, s, sx, sy, lean})` | everything inside goes around (x, y), turned and sized. `lean` pushes it to one side |
| `inside(corners, () => { … })` | only what is inside the corners is seen |
| `seed(n)` | the brush makes the same marks again. Call it before things that move, so that they do not boil |

**The projector:** `run({ draw, dur, poses: 12, sounds, old, dark })`. `old`: 0 a new film, 1 a worn one. `dark`: how black the corners are.

**Time:** `sway(t, seconds, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another

## 3. A house that is afraid

1. Draw a normal house with straight lines.
2. Push the top to one side, and make the roof twice as tall.
3. Move one corner of each window. Never the same one.
4. Paint one wall light and the next one dark, with no middle grey.
5. Put a black outline that is thicker below.

## 4. A shadow with a will of its own

`shadow` in `scene.js` takes the same pose as `robot`, so at first it obeys. Then give it another pose. This is the order that works:

| Moment | The hero | The shadow |
|---|---|---|
| Walk | on tiptoe | does the same, larger |
| Stop | looks at us | still moves one hand |
| Threat | sees it, and gets small | grows, claws up, eyes and teeth |
| Turn | does something unexpected | loses its face, and its size |

Draw all the parts of a shadow as **one** path. If you draw them one by one, you will see darker patches where they cross.

## 5. Choose the feeling

| Feeling | Light | Lines | Movement |
|---|---|---|---|
| Mystery | one small window lit | lean to one side | almost none |
| Fear | from below, long shadow | needles and claws | still, then sudden |
| Comedy | big star on the floor | round eyes among the points | run, stop, look at us |
| Sadness | a grey patch, far away | everything falls to the floor | slow, and head down |

## 6. The sounds

Each sound is `[second, type, volume, note]`: `film` the projector, `organ` and `bow`, a trembling cello, with their note, `piano` with its note, `step`, `thud`, `tick`, `bell`, `boing`, `slide`, `whoosh`. Note 45 is a low A, and 57 the next one. For fear, play these together: 33, 45, 51. For relief: 36, 48, 55, 64.

## 7. Prompts to copy

**An escape room**
> Use the german-expressionism skill. Vertical 5-second video for an escape room: a crooked house stands up on a hill, its door opens, light with points comes out, and a shadow with it. Title: "ONE HOUR TO GET OUT".

**A dentist, with humour**
> Use the german-expressionism skill. A patient sees the giant shadow of a monster on the wall. It comes nearer, and it is only a small dentist with a toothbrush. Title card: "SEE? IT WAS NOTHING". End with our name and phone.

**A theatre or a cinema**
> Use the german-expressionism skill. Trailer for a season of silent films: an usher with a lamp crosses a crooked corridor, and each door shows a different shadow. Leave room for the dates. 12 seconds, 1080x1920.

**A coffee shop**
> Use the german-expressionism skill. "MONDAY" as a horror film: a man in a coat drags his shadow up endless stairs. He drinks a coffee, and the shadow jumps up and dances.

**A still**
> Use the german-expressionism skill. One vertical poster for a crime novel: a street of needles, one lit window, and a tiny figure in a star of light.

To correct a result, name the piece and the change: "the tower more crooked", "a larger shadow", "fewer greys", "a cleaner film".

## 8. If it does not look right

| You see | Do this |
|---|---|
| A normal street at night | Lean the walls more, and paint the light on the floor with points |
| Everything is grey | Take the darks under 40 and the lights over 220 |
| The hero is lost | Put the light behind the dark coat, and dark behind the pale head |
| The shadow is not understood | Make it smaller, until its head and hands fit on the wall |
| The paint boils too much | Call `seed` with a fixed number, or use `piece` |
| A piece is cut at one side | Make its box larger |
| Two things look the same and should not | They have the same `piece` name |
