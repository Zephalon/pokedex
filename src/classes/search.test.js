import { applyFilter, EMPTY_FILTER, readFilter } from './filter';
import { getGeneration, species_list } from './species';
import { normalize } from './search';

const find = (changes, data = []) => applyFilter(species_list, { ...EMPTY_FILTER, ...changes }, data);
const names = (result) => result.pokemon.map(species => species.name);

test('normalizes accents, umlauts and symbols', () => {
    expect(normalize('Ho-Oh')).toBe('hooh');
    expect(normalize('Flabébé')).toBe('flabebe');
});

test('finds by number in several spellings', () => {
    ['25', '#25', '025', '#025'].forEach(query => expect(names(find({ query }))).toEqual(['Pikachu']));
});

test('finds by english name', () => {
    expect(names(find({ query: 'charizard' }))).toEqual(['Glurak']);
});

test('tolerates typos only when nothing matches exactly', () => {
    const result = find({ query: 'Pikatchu' });
    expect(result.fuzzy).toBe(true);
    expect(names(result)).toContain('Pikachu');

    expect(find({ query: 'glur' }).fuzzy).toBe(false);
});

test('filters favorites', () => {
    const data = [];
    data[7] = { starred: true };
    expect(names(find({ starred: true }, data))).toEqual(['Schiggy']);
});

test('maps ids to generations', () => {
    expect([1, 151, 152, 905, 906, 1025].map(id => getGeneration(id).id)).toEqual([1, 1, 2, 8, 9, 9]);
});

test('parses the query string', () => {
    expect(readFilter('?q=pika&typ=fire,water&gen=1,3&fav=1'))
        .toEqual({ query: 'pika', types: ['fire', 'water'], generations: [1, 3], starred: true });
});
