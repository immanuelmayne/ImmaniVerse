# ImmaniVerse

One website to play all of Immani's games:

| Game | Source |
|---|---|
| **Super City** – build your island, visit the city, get a job, drive, sail and fly | [super-city](https://github.com/immanuelmayne/super-city) |
| **ImmaniCraft** – mine, build, swim and craft, with up to 4 players on one screen | [ImmaniCraft](https://github.com/immanuelmayne/ImmaniCraft) |

**Play:** https://immanuelmayne.github.io/ImmaniVerse/

Each game still lives in its own repository. ImmaniVerse pulls in the latest version of each one
every time it is published (every push to `main`, plus once a day), so game updates show up
here automatically.

## Files
- `index.html` – home page with a card for each game and a "Continue" button for the last one played
- `play.html` – runs a game inside the site, with a bar to go back, go full screen or open the game alone
- `games.js` – the list of games (add a game here)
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
