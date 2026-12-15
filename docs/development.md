# Development

## Scripts

    npm start        # dev server on http://localhost:3000
    npm run build    # production build into build/
    npm run preview  # serve the production build locally
    npm test         # tests with Vitest
    npm run lint     # ESLint
    npm run deploy   # build and upload, see below

## Structure

| Folder | Content |
| --- | --- |
| `src/components` | React components: list, card (`Pokecard/`), quizzes (`Quiz/`), favorites transfer (`Favorites/`) |
| `src/classes` | Logic without React: search, filter, routing, quiz rounds, type multipliers; tested next to the code (`*.test.js`) |
| `src/hooks` | State of a quiz run, loading of details and JSON files |
| `src/data` | Data bundled with the app: species list, types |
| `public/data` | Data loaded on demand: details per Pokémon, evolutions, values for the quiz |
| `src/svg` | Icons, including one per type (`svg/types/`) |
| `vite/serviceWorker.js` | Builds the service worker from `src/serviceWorker/sw.js` |
| `scraper/` | Python scripts that fetch the data, see [data.md](data.md) |

## Deployment

`npm run deploy` builds the app and uploads `build/` via SSH (`scripts/deploy.sh`). The server needs no rsync: the files go as a tarball, then hashed files of older builds are removed from `assets/`.

The target is read from `.deploy` in the project root, which is not committed:

    SSH: ssh user@host
    FOLDER: /path/to/httpdocs
    URL: https://example.org/

After deploying, open the site and check the browser console.

The app has to be served from the root of its domain (it loads `/data/…`), over HTTPS.

## Offline & updates

The production build contains a service worker (`build/sw.js`). It is not active in development.

- **On the first visit** it stores the app itself and the sprites of all Pokémon (about 4 MB), so the list works offline.
- **Artwork, cries and details** are stored the first time a card is opened. Cards that were never opened show a hint while offline.
- **Updates:** every build gets a new version. The app looks for one every hour and whenever it comes back into view. A new version takes over at once and removes the files of the old one, so the page shows a notice to reload; it does not reload by itself, because a quiz may be running. Pictures, cries and data stay stored across versions.
