"""Scrape PokeAPI and write the data, sprites, official artwork and cries used by the app."""
import requests

from common import API, PUBLIC, SRC_DATA, download, get_json, localized_name, report_missing, save_cry, to_webp, write_json, missing
from names import scrape_names
from slim import slim_pokemon, slim_species
from values import write_values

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
    save_cry(pokemon_data, species_data['id'], species_data['name'])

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

scrape_names()
write_values()

print(f'\n=== Done: {len(all_types)} types, {len(species_list)} species, {len(pokemon_list)} pokemon ===')
report_missing()
