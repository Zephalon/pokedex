# Pokédex

A Pokédex for kids, built with React and Vite: all 1025 Pokémon as trading cards, with quizzes, favorites and offline support. The interface is in German.

**[Open the Pokédex](https://pokedex.addictivity.de)**

![The list, filtered by type](docs/screenshots/list-desktop.webp)

| List | Card | Quiz | Result |
| :---: | :---: | :---: | :---: |
| ![List on a phone](docs/screenshots/list.webp) | ![Card of a Pokémon](docs/screenshots/card.webp) | ![A round of "Welcher Typ?"](docs/screenshots/quiz.webp) | ![Result of a quiz](docs/screenshots/quiz-result.webp) |

## What it does

- **Cards** with flavor text, evolutions, stats, weaknesses, size compared to a child and the cry
- **Search** by German or English name or number, tolerant of typos; **filter** by type and generation
- **Four quizzes** of ten questions each, with stars and a record per quiz
- **Favorites**, also transferable to another device via QR code
- **Works offline** and can be installed as an app

More in [docs/features.md](docs/features.md).

## Quick start

Requires Node.js 20.19 or newer.

    npm ci
    npm start        # dev server on http://localhost:3000

Scripts, deployment and how the app works offline: [docs/development.md](docs/development.md).
Updating the Pokémon data: [docs/data.md](docs/data.md).

## Credits & license

Data from [PokeAPI](https://pokeapi.co). The official artwork is copyrighted and therefore not part of this repository; without it, the app shows the sprites (as in the screenshots). Code licensed under [GPL-3.0](LICENSE).
