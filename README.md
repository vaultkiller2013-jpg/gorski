# gorski

A small VR game where you play a gorilla with no legs and get around by pushing off the ground with your arms.

**Play:** https://vaultkiller2013-jpg.github.io/gorski/

On a Quest, open that link in the headset's own browser and press **Play in VR**. On a computer or phone the same page has a third-person view, with a list of places to jump to.

The first test level, a meadow with berries to collect, is still at https://vaultkiller2013-jpg.github.io/gorski/meadow.html

## Controls

| | VR | Keyboard | Touch or mouse |
|---|---|---|---|
| Move | Push the ground and pull back, one arm at a time | W A S D | Swipe down on the left or right side |
| Jump | Push down hard with both hands | Space | Jump button |
| Turn | Right stick | A and D | Swipe sideways |
| Back to start | B or Y | | |

## Monsters

- **Wick**, a living candle, haunts the long hall and the mine. It is slow but keeps coming.
- **Snowmaw** hides as a snowdrift in the snowy atrium and the shop. Look for a carrot and twigs sticking out. It is fast for a few seconds, then tires.
- **Tangle**, a spider made of Christmas lights, roams the shops. It dashes, then stops with its lights dimmed.

The spawn room is safe. Being caught sends you back there. From code or the browser console: `monsters.on('wick', false)`, `monsters.all(true)`, `monsters.speed = 1.3`.

## Files

- `index.html`: the game, with the Gorski map
- `gorski_map_web.glb`: the map model, with its lighting painted in
- `gorski_colliders.json`, `map-collision.js`: what hands and bodies can touch in the map, and the spawn point
- `mirrors.js`: the working mirrors
- `boards.js`, `gorski_boards.json`: write text or pictures on the blank boards, such as the leaderboard
- `version.js`: the version number shown on the page and on the computer screen at spawn, raised with every update
- `monsters/`: Wick, Snowmaw and Tangle. `index.js` is the brain, `nav.js` finds the way, `bodies.js` moves them, `sound.js` makes their noises, and each has one `.glb` model
- `meadow.html`: the first test level
- `vr-player.js`: headset and controller input
- `arm-locomotion.js`: the arm movement physics
- `gorilla-avatar.js`: poses the gorilla from the hands and body
- `gorilla.glb`, `gorilla_texture.png`, `gorilla_fur_mask.png`: the character
- `vendor/three`: three.js 0.180.0 (MIT license), included so the game needs no build step

## Run it locally

Run `python3 -m http.server` in this folder and open http://localhost:8000. VR needs either localhost or an https address.
