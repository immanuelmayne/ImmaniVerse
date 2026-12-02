# ImmaniVerse

One website to play all of Immani's games and learning apps. Each one is listed as either
**Game** or **Educational**, and the home page groups and filters them that way.

| Name | Listed as | Where its code lives |
|---|---|---|
| **Super City** – build your island, visit the city, get a job, drive, sail and fly | Game | [super-city](https://github.com/immanuelmayne/super-city) |
| **ImmaniCraft** – mine, build, swim and craft, with up to 4 players on one screen | Game | [ImmaniCraft](https://github.com/immanuelmayne/ImmaniCraft) |
| **Super Block** – endless 3D block world, Creative or Survival | Game | `games/super-block/` |
| **Mon Blocx** – 2D mining and crafting, with a monster volcano at night | Game | `games/mon-blocx/` |
| **Block Obby** – 50 3D obstacle courses plus a level editor | Game | `games/block-obby/` |
| **Obby Dash** – 30 side-scrolling obstacle levels | Game | `games/obby-dash/` |
| **Cube Dash** – one-button rhythm jumper, five levels | Game | `games/cube-dash/` |
| **Traffic Dodge 3D** – weave through highway traffic | Game | `games/traffic-dodge-3d/` |
| **Paper Grab** – claim land and cut off rival bots | Game | `games/paper-grab/` |
| **City Builder** – roads, zones and power, grow a hamlet into a metropolis | Game | `games/city-builder/` |
| **Hex Space Island** – math missions keep your monsters' island in oxygen | Educational | `games/hex-space-island/` |
| **Sun & Moon Math** – sun and moon logic puzzle with math hints | Educational | `games/sun-moon-math/` |
| **CodeCritters** – short JavaScript, HTML and CSS lessons | Educational | `games/codecritters/` |
| **Solar Lab** – eclipse simulator and solar system sandbox | Educational | `games/solar-lab/` |

**Play:** https://immanuelmayne.github.io/ImmaniVerse/

Super City and ImmaniCraft live in their own repositories: ImmaniVerse pulls in their latest
version every time it is published (every push to `main`, plus once a day). The other games are
single HTML files kept in `games/` here. The 3D ones share one copy of three.js in `vendor/`.

## Saving
In a game, 💾 Save keeps your progress. Leaving with unsaved progress asks "Are you sure you want
to leave? Your progress is not saved." with Save and leave, Stay, or Leave. Leave (or closing the
page) puts the game back to the last save the next time ImmaniVerse opens. This is `vendor/saves.js`;
games whose progress only lived in memory now keep it in the browser (Super Block, Sun & Moon Math,
CodeCritters, and ImmaniCraft through `adapters/immanicraft-save.js`, added by the build).

## Offline play
The first visit saves every game on the device (`sw.js`, filled in by the build), so after that
ImmaniVerse works with no internet. On a phone, choose "Add to Home Screen" to open it like an app.
Each new build is downloaded in the background the next time the device is online.

## Files
- `index.html` – home page with a card for each game and a "Continue" button for the last one played
- `play.html` – runs a game inside the site, with a bar to go back, go full screen or open the game alone
- `games.js` – the list (add a game or learning app here, with `category: 'Game'` or `'Educational'`)
- `games/<id>/index.html` – the games that live in this repository
- `vendor/sfx.js` – sound effects for the games that had none (made in the browser, no music); the 🔊 button in the ImmaniVerse bar mutes them
- `vendor/three-r128.min.js` – three.js r128 (MIT licence), used by the 3D games
- `img/` – logo and game screenshots
- `sw.js`, `offline.js`, `manifest.webmanifest` – offline play and the home-screen app
- `scripts/build.mjs` – puts the hub and every game together in `dist/` and lists them for offline play
- `.github/workflows/pages.yml` – builds and publishes the site to GitHub Pages

## Build it locally
Needs Node.js 24 or newer, with `super-city` and `ImmaniCraft` cloned next to this folder:
```
(cd ../super-city && npm ci && npm run build)
npm run build      # site in dist/
npm run preview    # build, then serve at http://localhost:8080
```

## Android and iPhone apps
The same `dist/` build is the app. `npm run android` / `npm run ios` open it in Android Studio / Xcode (Xcode needs a Mac).
GitHub Actions builds both on every push: an installable APK and an iOS simulator build right away, and signed
store builds (Play Internal testing, TestFlight) once the keys in **STORE-SETUP.md** are added as secrets.

## Turning on the website (one time)
In this repository's **Settings → Pages**, set **Source** to **GitHub Actions**, then re-run the
"Publish ImmaniVerse" workflow from the **Actions** tab. GitHub Pages on a private repository
needs a paid GitHub plan; on a free account, make the repository public first
(**Settings → General → Danger Zone → Change visibility**).
