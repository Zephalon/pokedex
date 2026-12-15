# Data

The app uses the free data from [PokeAPI](https://pokeapi.co), fetched and transformed by the Python scripts in `scraper/`. The data and the sprites of all Pokémon up to generation 9 are part of the repository, so scraping is only needed to update or extend them.

## Scraping

    brew install webp ffmpeg   # cwebp converts the artwork, ffmpeg the cries
    cd scraper
    python3 -m venv .venv && source .venv/bin/activate
    pip install -r requirements.txt
    python pokeapi.py

The scraper keeps only the fields the app uses (see `slim.py`). To slim files scraped with an older version, run `python slim.py`.

## Artwork and cries

The same run downloads

- the official artwork into `public/pokemon_artwork/[species_id].webp`. It is copyrighted and therefore not part of the repository. Without it, the app shows the sprites.
- the cries into `public/pokemon_cries/[species_id].mp3`. Without them, the cry button is hidden.

## Single steps

| Script | What it updates |
| --- | --- |
| `python cries.py` | Only the cries, for an existing dataset |
| `python names.py` | German names of abilities and evolution items |
| `python values.py` | `public/data/values.json`: height, weight and base stats of all species, for the quiz "Wer hat mehr?" |
