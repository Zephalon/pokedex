"""Scrape PokeAPI and write the data, sprites and official artwork used by the app."""
import json
import shutil
import subprocess
from pathlib import Path

import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

from slim import slim_pokemon, slim_species

API = 'https://pokeapi.co/api/v2/'
LANGUAGE = 'de'
FALLBACK_LANGUAGE = 'en'

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
SRC_DATA = ROOT / 'src' / 'data'

# artwork is served as WebP (about 70 % smaller than the PNG from PokeAPI)
CWEBP = shutil.which('cwebp')
if not CWEBP:
    raise SystemExit('cwebp is required to convert the artwork: brew install webp')
CWEBP_ARGS = ['-quiet', '-q', '82', '-alpha_q', '90', '-m', '6']

session = requests.Session()
session.headers['User-Agent'] = 'pokedex-scraper'
session.mount('https://', HTTPAdapter(max_retries=Retry(total=5, backoff_factor=1, status_forcelist=[429, 500, 502, 503, 504])))

missing = {'sprites': [], 'artwork': [], 'evolutions': [], 'names': []}


def get_json(url):
    response = session.get(url, timeout=30)
    response.raise_for_status()
    return response.json()


def write_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, 'w') as f:
        json.dump(data, f)


def download(url, path, kind, label):
    """Download a binary file; record it as missing instead of failing the whole run."""
    if not url:
        missing[kind].append(label)
        return
    try:
        response = session.get(url, timeout=30)
        response.raise_for_status()
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(response.content)
    except requests.RequestException as error:
        print(f'  Could not save {kind} for {label}: {error}')
        missing[kind].append(label)


def to_webp(path, kind, label):
    """Convert a downloaded PNG to WebP next to it and remove the PNG."""
    if not path.exists():
        return
    try:
        subprocess.run([CWEBP, *CWEBP_ARGS, str(path), '-o', str(path.with_suffix('.webp'))], check=True)
        path.unlink()
    except subprocess.CalledProcessError as error:
        print(f'  Could not convert {kind} for {label}: {error}')
        missing[kind].append(label)


def localized_name(names, label):
    """Return the name in LANGUAGE, falling back to FALLBACK_LANGUAGE."""
    by_language = {row['language']['name']: row['name'] for row in names}
    if LANGUAGE not in by_language:
        missing['names'].append(label)
    return by_language.get(LANGUAGE) or by_language.get(FALLBACK_LANGUAGE) or label


# DAMAGE RELATIONS
all_types = {}
for type_ref in get_json(API + 'type?limit=100')['results']:
    type_details = get_json(type_ref['url'])
    print('Scraping type: ' + type_details['name'])
    all_types[type_details['name']] = {
        'id': type_details['id'],
        'name': localized_name(type_details['names'], type_details['name']),
        'damage_relations': type_details['damage_relations']
    }

write_json(SRC_DATA / 'all_types.json', all_types)

# SPECIES DATA
pokemon_list = get_json(API + 'pokemon?limit=10000&offset=0')['results']
species_list = []

for index, pokemon in enumerate(pokemon_list, start=1):
    print(f'Scraping #{index}/{len(pokemon_list)} ({pokemon["name"]})')

    pokemon_data = get_json(pokemon['url'])
    write_json(PUBLIC / 'data' / 'pokemon' / (pokemon_data['name'] + '.json'), slim_pokemon(pokemon_data))

    # save species, evolutions, sprite and artwork only for the default pokemon (no mega or other forms)
    if not pokemon_data['is_default']:
        continue

    species_data = get_json(pokemon_data['species']['url'])
    write_json(PUBLIC / 'data' / 'species' / (species_data['name'] + '.json'), slim_species(species_data))

    evolution_id = False
    if species_data['evolution_chain']:
        try:
            evolution_data = get_json(species_data['evolution_chain']['url'])
            write_json(PUBLIC / 'data' / 'evolutions' / (str(evolution_data['id']) + '.json'), evolution_data)
            evolution_id = evolution_data['id']
        except requests.RequestException as error:
            print(f'  Could not save evolution chain: {error}')
            missing['evolutions'].append(species_data['name'])

    # the app addresses sprites by species slug
    download(pokemon_data['sprites']['front_default'], PUBLIC / 'pokemon_sprites' / (species_data['name'] + '.png'), 'sprites', species_data['name'])

    artwork_url = pokemon_data['sprites']['other']['official-artwork']['front_default']
    artwork_path = PUBLIC / 'pokemon_artwork' / (str(species_data['id']) + '.png')
    download(artwork_url, artwork_path, 'artwork', species_data['name'])
    to_webp(artwork_path, 'artwork', species_data['name'])

    species_list.append({
        'id': species_data['id'],
        'slug': species_data['name'],
        'name': localized_name(species_data['names'], species_data['name']),
        'pokemon': pokemon_data['name'],
        'types': [entry['type']['name'] for entry in pokemon_data['types']],
        'evolution_id': evolution_id
    })

species_list.sort(key=lambda species: species['id'])
write_json(SRC_DATA / 'species.json', species_list)

print(f'\n=== Done: {len(all_types)} types, {len(species_list)} species, {len(pokemon_list)} pokemon ===')
for kind, labels in missing.items():
    if labels:
        print(f'Missing {kind} ({len(labels)}): {", ".join(labels)}')
