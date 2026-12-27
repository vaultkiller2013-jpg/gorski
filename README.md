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
| Turn | Right stick, sideways | A and D | Swipe sideways |
| Back to start | B or Y | | |
| Press a screen or button | Touch it, or point and pull the trigger. Hold or slide where it says so | | Click or tap |
| Pick up and throw | Grip, or trigger | Q drops | Click to pick up, click to throw |
| Point a finger | Squeeze grip and let go of the trigger. Your hand also points by itself at a screen | | |
| Move your fingers | Left stick for the left hand, right stick for the right. Down curls them, up bends them back and spreads them. Left stick sideways swings them. While you point, the stick aims that finger | | |
| Make a fist | Squeeze grip and trigger | | |
| Use what you hold | Trigger while gripping | | Click |
| Your menus | Raise your left hand. X hides them | M | Menu button |
| Platforms, when switched on | Grip in mid air | E | |

## Things to do

- **Mod menus**: Teleport is free. Buy Punch, OP and Size on their stands with coins, then use them from your left hand.
- **Money**: levels, quests, the daily gift and the advent house pay coins. Scrap thrown in the recycler pays bolts.
- **Stands in the atrium**: PLAY starts Sandbox, Don't Splash, Be the Monster or a brawl against the dummies. Press it again to stop.
- **Leaderboard**: ranks the players saved on this device. In a room with friends it ranks everyone in the room. Add players on the computer at spawn, which also sets your name, turning and sound.

Everything is saved in the browser on your device. Nothing costs real money.

## Play with friends

Headsets, phones and computers can play in the same room, up to 10 players.

1. On the page, press **Friends**, then **Make a room**. In VR, open **FRIENDS** on the computer at spawn.
2. Press **Copy link** and send it, or tell your friend the 6 letter code.

You see each other's gorillas, hands, clothes and names, and the things people pick up or throw. Punches, snowballs, bangs and traps reach your friends, and the leaderboard ranks everyone in the room. In the Backrooms the same monsters hunt all of you. Dummies, rounds, ore rocks and loose scrap are still each player's own, and there is no voice chat.

- A room is private: nobody can come in without the code. Players connect straight to each other, which lets the others in a room see your internet address, so only share a code with people you know.
- There is no game server and no account. Public Nostr relays make the introduction, and they only see scrambled text.
- Some school, work and mobile networks refuse direct connections. The game then says that your networks block each other.

## The Backrooms

The map for Be the Monster: 233 rooms, about 115 by 115 metres. Press PLAY on the Be the Monster stand in the atrium, or pick Backrooms from the teleport menu or the Go to list. The door under the EXIT sign in the stair hall leads back to the lobby.

- The stair hall, the long corridors, the chair tower, the orange room, the lamp room, the pillar room and the balcony hall follow a video. The rest was made up in the same style.
- The hum is made in the browser from tones measured in that video. There is no sound file.
- Rounds with players are not built yet. For now it is a map to explore.

Three gorilla hybrids live here, each in its own part. The stair hall is safe, and being caught gets you torn apart and sends you back there. The switch beside the exit door turns them off.

- **Borer** has a drill for a hand and a lamp on its helmet. It is slow but keeps coming. It haunts the middle.
- **Buzzjaw** has a chainsaw. It charges, then stops to rev up again. It has the east side.
- **Snips** has scissors for both hands and walks on the blades. It plays dead on the west side, wakes when you come close, and tires quickly.

## Files

- `index.html`: the game, with the Gorski map
- `gorski_map_web.glb`: the map model, with its lighting painted in
- `gorski_colliders.json`, `map-collision.js`: what hands and bodies can touch in the map, and the spawn point
- `rooms.js`: draws only the rooms you can see, to keep the game fast
- `mirrors.js`: the working mirrors
- `boards.js`, `gorski_boards.json`: write text or pictures on the blank boards, such as the leaderboard
- `version.js`: the version number shown on the page and on the computer screen at spawn, raised with every update
- `backrooms/`: the Backrooms map. `index.js` loads and draws it, `hum.js` makes the sound, `hunters.js` puts the monsters in, and the rest is made by the map builder: rooms, light, snow, what can be touched and where monsters can walk
- `monsters/`: the gorilla hybrids Buzzjaw, Borer and Snips. `index.js` is the brain, `nav.js` finds the way, `bodies.js` moves them, `sound.js` makes their noises, and each has one `.glb` model. `gore.js` is what happens when one gets hold of somebody, and `torn.js` cuts the player's gorilla into parts
- `play/`: everything you can use. `systems.js` ties it together, `screens.js` draws every board, `powers.js` has the menus, `things.js` the items you can hold, `arena.js` the dummies and rounds, `models.js` the item and clothing models, `store.js` the saved players, `panels.js` and `font.js` the touch screens, and `sound.js` the sounds and radio
- `play/news.js`: the text on the What's New board and the weekly polls
- `net/`: playing with friends. `room.js` opens the private room, `online.js` ties it to the game, `friend.js` shows one friend, and `pose.js` packs and smooths how a gorilla stands
- `meadow.html`: the first test level
- `vr-player.js`: headset and controller input
- `arm-locomotion.js`: the arm movement physics
- `gorilla-avatar.js`: poses the gorilla from the hands and body
- `gorilla.glb`, `gorilla_texture.png`, `gorilla_fur_mask.png`: the character
- `vendor/three`: three.js 0.180.0 (MIT license), included so the game needs no build step
- `vendor/trystero`: Trystero 0.27.0 (MIT license), the library that connects players

## Run it locally

Run `python3 -m http.server` in this folder and open http://localhost:8000. VR needs either localhost or an https address.
