# Pokédex

A simple Pokédex for kids made with React and Vite. It shows for all species:
- Name
- Types
- Sprite & Artwork
- ID
- Genus & Flavor Text
- Evolutions
- Stats & Strength

Also you can:
- Search for Pokémon by name (German or English) or number, tolerant of typos
- Filter by type, generation and favorites (kept in the URL)
- Add Pokémon to favorites

The interface is currently only available in german but can easily be modified.

Here's a [preview](https://pokedex.addictivity.de).

## Installation
Requires Node.js 20.19 or newer.

    npm ci

## Scraping

This project uses the free data from [PokeAPI](https://pokeapi.co), which is cached and transformed with a Python script. The basic dataset and all sprites (up to Gen 9) are already included in the repository. If you need to update or modify the database you can always re-scrape the API:

    brew install webp   # provides cwebp for the artwork conversion
    cd scraper
    python3 -m venv .venv && source .venv/bin/activate
    pip install -r requirements.txt
    python pokeapi.py

The scraper keeps only the fields the app uses (see `scraper/slim.py`). To slim files scraped with an older version, run `python slim.py`.

The same run also downloads the official artwork into `public/pokemon_artwork/[species_id].webp`. The artwork is copyrighted and therefore not included in this repository. If it is missing, the app falls back to the low-res sprites.

## Development & Building

    npm start        # dev server on http://localhost:3000
    npm run build    # production build into build/
    npm run preview  # serve the production build locally
    npm test         # run tests with Vitest
    npm run lint     # lint with ESLint