"""Reduce the PokeAPI responses to the fields the app uses (and may use soon).

Used by pokeapi.py while scraping. Run it directly to slim the files already in public/data:
    python slim.py
"""
import json
from pathlib import Path

LANGUAGES = {'de', 'en'}

POKEMON_KEYS = ['id', 'name', 'is_default', 'species', 'height', 'weight', 'abilities', 'stats', 'types', 'cries']
SPECIES_KEYS = ['id', 'name', 'order', 'gender_rate', 'capture_rate', 'is_baby', 'is_legendary', 'is_mythical',
                'egg_groups', 'color', 'shape', 'habitat', 'generation', 'evolves_from_species', 'evolution_chain',
                'names', 'genera', 'flavor_text_entries', 'varieties']
LOCALIZED_KEYS = ['names', 'genera', 'flavor_text_entries']


def pick(data, keys):
    return {key: data[key] for key in keys if key in data}


def slim_pokemon(data):
    return pick(data, POKEMON_KEYS)


def slim_species(data):
    data = pick(data, SPECIES_KEYS)
    for key in LOCALIZED_KEYS:
        data[key] = [entry for entry in data.get(key, []) if entry['language']['name'] in LANGUAGES]
    return data


def slim_folder(folder, slim):
    before = after = 0
    for path in sorted(folder.glob('*.json')):
        before += path.stat().st_size
        data = slim(json.loads(path.read_text()))
        path.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
        after += path.stat().st_size
    print(f'{folder.name}: {before / 1e6:.1f} MB -> {after / 1e6:.1f} MB')


if __name__ == '__main__':
    data_folder = Path(__file__).resolve().parent.parent / 'public' / 'data'
    slim_folder(data_folder / 'pokemon', slim_pokemon)
    slim_folder(data_folder / 'species', slim_species)
