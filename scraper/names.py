"""German names of the abilities and evolution items, which the pokemon data only names by slug.

Part of pokeapi.py. Run it directly to update src/data/names.json from the data already in public/data:
    python names.py
"""
import json

from common import API, PUBLIC, SRC_DATA, get_json, localized_name, report_missing, write_json


def evolution_items():
    items = set()

    def walk(chain):
        for details in chain['evolution_details']:
            items.update(details[key]['name'] for key in ('item', 'held_item') if details.get(key))
        for next_chain in chain['evolves_to']:
            walk(next_chain)

    for path in (PUBLIC / 'data' / 'evolutions').glob('*.json'):
        walk(json.loads(path.read_text())['chain'])
    return items


def abilities():
    return {entry['ability']['name']
            for path in (PUBLIC / 'data' / 'pokemon').glob('*.json')
            for entry in json.loads(path.read_text())['abilities']}


def localize(endpoint, slugs):
    names = {}
    for slug in sorted(slugs):
        print(f'Scraping {endpoint}: {slug}')
        names[slug] = localized_name(get_json(f'{API}{endpoint}/{slug}')['names'], slug)
    return names


def scrape_names():
    write_json(SRC_DATA / 'names.json', {
        'abilities': localize('ability', abilities()),
        'items': localize('item', evolution_items())
    })


if __name__ == '__main__':
    scrape_names()
    report_missing()
