import { OPTION_COUNT } from './quiz';
import { getSpeciesBySlug, species_list } from './species';
import { createTypeGuessRound, typeNames } from './typeGuess';

test('exactly one of the offered types is a type of the pokemon', () => {
    for (let i = 0; i < 300; i++) {
        const { shown: [subject], answer, options } = createTypeGuessRound(species_list);

        expect(options).toHaveLength(OPTION_COUNT);
        expect(new Set(options.map(option => option.id)).size).toBe(OPTION_COUNT);
        expect(options.filter(option => subject.types.includes(option.id))).toEqual([answer]);
    }
});

test('names the types of a pokemon', () => {
    expect(typeNames(getSpeciesBySlug('charizard').types)).toBe('Feuer und Flug');
    expect(typeNames(getSpeciesBySlug('pikachu').types)).toBe('Elektro');
});
