// house.js: second example. A crooked house opens its door, and the light comes out. Copy it over assets/scene.js to see it.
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
