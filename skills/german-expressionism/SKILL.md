---
name: german-expressionism
description: >-
  Builds animations, videos and lettering in the style of 1920s German expressionist cinema, in code: painted scenery
  with crooked houses and impossible windows, light with points painted on the floor, huge shadows that act on their own,
  title cards and a worn black-and-white film, exported as MP4 (vertical 9:16 or any size). Use when something should
  look like silent horror film, a crooked painted set or a nightmare in black and white, or when the user asks for
  expresionismo alemán. Not for modern horror with blood, film noir photographs, or copies of known films.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.1.0"
---

# German Expressionism

The set does not show a street. It shows **how the street feels to somebody who is afraid**. `assets/paint.js` has the brushes, the light and the old film, `assets/stage.js` the projector, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **No vertical is vertical.** Walls lean in, roofs are needles, windows are never rectangles. Two parallel lines are a mistake.
2. **Light is painted.** It has points, an outline and a place on the floor. It does not have to agree with the lamp.
3. **The shadow is a character.** It is larger than its owner, and it wants something.
4. **Black, white, and few greys.** The hero has the strongest contrast of the picture. The rest is dark.
5. **Everything points at the hero:** walls, steps, rays and roads.
6. **Big gestures.** There is no voice, so hands and eyes speak. White hands, dark coat.
7. **You see the paint and the film:** brush marks, thick outlines, grain, scratches and dark corners.

## Steps

1. **Write the fear in one sentence:** who is afraid, of what, and why it is funny or sad in the end.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the street, the character, the words and the signature.
3. **Paint the set in pieces:** sky, far houses, one dark wall, one pale wall, floor. Each one in `piece(…)`, so that it is painted only once.
4. **Leave the pale wall empty.** The shadow needs it.
5. **Put the light on the floor** with `spikes` or your own corners, and the hero in its centre.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts.

`references/style.md` has the numbers behind the look, a palette, times and five subjects: read it before you choose colours and speeds. `examples/house.js` is a second, shorter scene.

## How it moves

- **The set stands up** from the floor, piece by piece, like a folding stage.
- **Slow, still, sudden.** A long tiptoe, a complete stop, then one strong pose.
- **The shadow is late,** then it is early, and then it does not obey at all.
- **The picture leans** a little more when there is fear, and goes back when it ends.
- **A title card** says the one word that matters. Half a second or a little more.
- **The iris** opens and closes the story, with points too.

## Before rendering

- [ ] The hero is read at once, in the size of a stamp.
- [ ] The shadow is entire on the pale wall, face included.
- [ ] There is no straight box, no centred symmetry and no right angle.
- [ ] White is used in three places at most: the light, the face and one window or moon.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Copy sets, characters, make-up or posters from known films. Invent your own street and your own monster.
- Use blood or real violence. The fear is in the shapes.
- Use uniforms, party symbols or caricatures of any people, even as "period detail".
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
