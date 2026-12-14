import { getSpecies, getSpeciesBySlug, neighbourId, formatId, species_list } from './species';
import getFlavorText from './flavorText';
import { formatMultiplier, groupWeaknesses } from './getMultipliers';

describe('species', () => {
    test('looks up by id and slug', () => {
        expect(getSpecies(6).slug).toBe('charizard');
        expect(getSpeciesBySlug('charizard').id).toBe(6);
        expect(getSpecies(9999)).toBeUndefined();
    });

    test('wraps around at both ends', () => {
        expect(neighbourId(1, -1)).toBe(species_list.length);
        expect(neighbourId(species_list.length, 1)).toBe(1);
        expect(neighbourId(5, 1)).toBe(6);
    });

    test('pads the number', () => {
        expect(formatId(6)).toBe('#006');
        expect(formatId(1025)).toBe('#1025');
    });
});

describe('flavor text', () => {
    const entry = (flavor_text, language = 'de') => ({ flavor_text, language: { name: language } });

    test('takes the newest entry in the language and cleans it up', () => {
        const data = {
            genera: [{ genus: 'Flame Pokémon', language: { name: 'en' } }, { genus: 'Flammen-Pokémon', language: { name: 'de' } }],
            flavor_text_entries: [entry('Dieses POKéMON\nist alt.'), entry('Dieses POKéMON\fist neu.'), entry('English text.', 'en')]
        };

        expect(getFlavorText(data)).toEqual({ genus: 'Flammen-Pokémon', text: 'Dieses Pokémon ist neu.' });
    });

    test('copes with missing data', () => {
        expect(getFlavorText(null)).toEqual({ genus: '', text: '' });
    });
});

describe('weaknesses', () => {
    test('groups attack types against fire/flying', () => {
        const groups = Object.fromEntries(groupWeaknesses(['fire', 'flying']).map(group => [group.id, group.entries]));

        expect(groups.strong[0]).toEqual({ type: 'rock', multiplier: 4 });
        expect(groups.strong.map(entry => entry.type)).toEqual(expect.arrayContaining(['water', 'electric']));
        expect(groups.weak.map(entry => entry.type)).toEqual(expect.arrayContaining(['grass', 'bug', 'fire']));
        expect(groups.none).toEqual([{ type: 'ground', multiplier: 0 }]);
    });

    test('leaves out empty groups', () => {
        expect(groupWeaknesses(['normal']).map(group => group.id)).toEqual(['strong', 'none']);
    });

    test('formats multipliers as fractions', () => {
        expect([4, 2, 0.5, 0.25, 0].map(formatMultiplier)).toEqual(['×4', '×2', '×½', '×¼', '×0']);
    });
});
