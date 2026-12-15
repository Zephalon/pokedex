// Species lookup by id and slug: built once instead of filtering the whole list on every access
import species_list from '../data/species.json';

const by_id = new Map(species_list.map(species => [species.id, species]));
const by_slug = new Map(species_list.map(species => [species.slug, species]));

export { species_list };

// only the types that pokemon actually have, in the order they first appear in the dex
export const TYPES = [...new Set(species_list.flatMap(species => species.types))];

export const getSpecies = (id) => by_id.get(id);
export const getSpeciesBySlug = (slug) => by_slug.get(slug);

// ids run from 1 to n without gaps: step through them and wrap around at both ends
export function neighbourId(id, step) {
    const count = species_list.length;
    return ((id - 1 + step) % count + count) % count + 1;
}

// background class of a card in the colors of its types
export const typeClass = (species) => 'type type-' + (species ? species.types.join('-') : 'normal');

export const formatId = (id) => '#' + String(id).padStart(3, '0');

// National dex ranges of the generations, named after their regions
export const GENERATIONS = [
    { id: 1, region: 'Kanto', last: 151 },
    { id: 2, region: 'Johto', last: 251 },
    { id: 3, region: 'Hoenn', last: 386 },
    { id: 4, region: 'Sinnoh', last: 493 },
    { id: 5, region: 'Einall', last: 649 },
    { id: 6, region: 'Kalos', last: 721 },
    { id: 7, region: 'Alola', last: 809 },
    { id: 8, region: 'Galar', last: 905 },
    { id: 9, region: 'Paldea', last: Infinity }
];

export const getGeneration = (id) => GENERATIONS.find(generation => id <= generation.last);
