// List filter, mirrored in the query string so a filtered list can be bookmarked and shared.
// The hash stays reserved for the open card.
import { getGeneration } from './species';
import { matchesExactly, matchesFuzzy } from './search';

export const EMPTY_FILTER = { query: '', types: [], generations: [], starred: false };

const list = (value) => value ? value.split(',').filter(Boolean) : [];

export function readFilter(search = window.location.search) {
    const params = new URLSearchParams(search);

    return {
        query: params.get('q') ?? '',
        types: list(params.get('typ')),
        generations: list(params.get('gen')).map(Number).filter(Boolean),
        starred: params.get('fav') === '1'
    };
}

export function writeFilter(filter) {
    const params = new URLSearchParams();
    if (filter.query) params.set('q', filter.query);
    if (filter.types.length) params.set('typ', filter.types.join(','));
    if (filter.generations.length) params.set('gen', filter.generations.join(','));
    if (filter.starred) params.set('fav', '1');

    const search = params.toString().replace(/%2C/g, ',');
    window.history.replaceState(null, '', window.location.pathname + (search ? '?' + search : '') + window.location.hash);
}

// number of active filters besides the search text
export const countFilters = (filter) => filter.types.length + filter.generations.length + (filter.starred ? 1 : 0);

export const isFiltered = (filter) => Boolean(filter.query.trim()) || countFilters(filter) > 0;

export const toggle = (values, value) => values.includes(value) ? values.filter(v => v !== value) : [...values, value];

// all selected types must match (a combination like fire + flying), any selected generation may match
export function applyFilter(species_list, filter, pokemon_data) {
    const query = filter.query.trim();

    const candidates = species_list.filter(species =>
        (!filter.starred || pokemon_data[species.id]?.starred) &&
        filter.types.every(type => species.types.includes(type)) &&
        (!filter.generations.length || filter.generations.includes(getGeneration(species.id).id))
    );

    if (!query) return { pokemon: candidates, fuzzy: false };

    const exact = candidates.filter(species => matchesExactly(species, query));
    if (exact.length) return { pokemon: exact, fuzzy: false };

    return { pokemon: candidates.filter(species => matchesFuzzy(species, query)), fuzzy: true };
}
