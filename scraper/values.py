"""Write height, weight and base stats of all species into one small file, for the comparison quiz.

Used by pokeapi.py after scraping. Run it directly to rebuild the file from the data in public/data:
    python values.py
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
POKEMON = ROOT / 'public' / 'data' / 'pokemon'
STATS = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed']
FIELDS = ['height', 'weight'] + STATS


def write_values():
    values = {}
    for species in json.loads((ROOT / 'src' / 'data' / 'species.json').read_text()):
        pokemon = json.loads((POKEMON / (species['pokemon'] + '.json')).read_text())
        stats = {entry['stat']['name']: entry['base_stat'] for entry in pokemon['stats']}
        values[species['id']] = [pokemon['height'], pokemon['weight']] + [stats[name] for name in STATS]

    path = ROOT / 'public' / 'data' / 'values.json'
    path.write_text(json.dumps({'fields': FIELDS, 'values': values}, separators=(',', ':')))
    print(f'Values of {len(values)} species: {path.stat().st_size / 1e3:.0f} kB')


if __name__ == '__main__':
    write_values()
