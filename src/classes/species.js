// Species lookup by id and slug: built once instead of filtering the whole list on every access
import species_list from '../data/species.json';

const by_id = new Map(species_list.map(species => [species.id, species]));
const by_slug = new Map(species_list.map(species => [species.slug, species]));

export { species_list };

export const getSpecies = (id) => by_id.get(id);
export const getSpeciesBySlug = (slug) => by_slug.get(slug);

// ids run from 1 to n without gaps: step through them and wrap around at both ends
export function neighbourId(id, step) {
    const count = species_list.length;
    return ((id - 1 + step) % count + count) % count + 1;
}

export const formatId = (id) => '#' + String(id).padStart(3, '0');
