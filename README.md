# ImmaniVerse

One website to play all of Immani's games:

| Game | Where its code lives |
|---|---|
| **Super City** – build your island, visit the city, get a job, drive, sail and fly | [super-city](https://github.com/immanuelmayne/super-city) |
| **ImmaniCraft** – mine, build, swim and craft, with up to 4 players on one screen | [ImmaniCraft](https://github.com/immanuelmayne/ImmaniCraft) |
| **Super Block** – endless 3D block world, Creative or Survival | `games/super-block/` |
| **Mon Blocx** – 2D mining and crafting, with a monster volcano at night | `games/mon-blocx/` |
| **Block Obby** – 50 3D obstacle courses plus a level editor | `games/block-obby/` |
| **Obby Dash** – 30 side-scrolling obstacle levels | `games/obby-dash/` |
| **Cube Dash** – one-button rhythm jumper, five levels | `games/cube-dash/` |
| **Traffic Dodge 3D** – weave through highway traffic | `games/traffic-dodge-3d/` |
| **Paper Grab** – claim land and cut off rival bots | `games/paper-grab/` |
| **Hex Space Island** – math missions keep your monsters' island in oxygen | `games/hex-space-island/` |
| **Sun & Moon Math** – sun and moon logic puzzle with math hints | `games/sun-moon-math/` |

**Play:** https://immanuelmayne.github.io/ImmaniVerse/

Super City and ImmaniCraft live in their own repositories: ImmaniVerse pulls in their latest
version every time it is published (every push to `main`, plus once a day). The other games are
single HTML files kept in `games/` here. The 3D ones share one copy of three.js in `vendor/`.

## Files
- `index.html` – home page with a card for each game and a "Continue" button for the last one played
- `play.html` – runs a game inside the site, with a bar to go back, go full screen or open the game alone
- `games.js` – the list of games (add a game here)
- `games/<id>/index.html` – the games that live in this repository
- `vendor/three-r128.min.js` – three.js r128 (MIT licence), used by the 3D games
- `img/` – logo and game screenshots
- `scripts/build.mjs` – puts the hub and both games together in `dist/`
- `.github/workflows/pages.yml` – builds and publishes the site to GitHub Pages

## Build it locally
Needs Node.js 24 or newer, with `super-city` and `ImmaniCraft` cloned next to this folder:
```
(cd ../super-city && npm ci && npm run build)
npm run build      # site in dist/
npm run preview    # build, then serve at http://localhost:8080
```

## Turning on the website (one time)
In this repository's **Settings → Pages**, set **Source** to **GitHub Actions**, then re-run the
"Publish ImmaniVerse" workflow from the **Actions** tab. GitHub Pages on a private repository
needs a paid GitHub plan; on a free account, make the repository public first
(**Settings → General → Danger Zone → Change visibility**).
