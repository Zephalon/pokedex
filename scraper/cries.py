"""Download the cries of all species from the pokemon data already in public/data.

pokeapi.py does the same while scraping; run this only to add the cries to an existing dataset:
    python cries.py
"""
import json

from common import PUBLIC, SRC_DATA, report_missing, save_cry

for species in json.loads((SRC_DATA / 'species.json').read_text()):
    if (PUBLIC / 'pokemon_cries' / f'{species["id"]}.mp3').exists():
        continue
    print(f'Cry #{species["id"]} ({species["slug"]})')
    pokemon_data = json.loads((PUBLIC / 'data' / 'pokemon' / f'{species["pokemon"]}.json').read_text())
    save_cry(pokemon_data, species['id'], species['slug'])

report_missing()
