import getMultipliers from './getMultipliers';
import { OPTION_COUNT } from './quiz';
import { getSpeciesBySlug, species_list } from './species';
import { createTypeRound } from './typeDuel';

test('exactly one of the offered attacks answers the question', () => {
    const asked = new Set();

    for (let i = 0; i < 300; i++) {
        const { shown: [subject], question, answer, options } = createTypeRound(species_list);
        const defense = getMultipliers(subject.types).defense;
        asked.add(question.id);

        expect(options).toHaveLength(OPTION_COUNT);
        expect(new Set(options.map(option => option.id)).size).toBe(OPTION_COUNT);
        expect(options.filter(option => question.matches(defense[option.id]))).toEqual([answer]);
        options.forEach(option => expect(option.multiplier).toBe(defense[option.id]));
    }

    expect([...asked].sort()).toEqual(['none', 'strong']);
});

test('asks for the attack without effect only if there is one', () => {
    const ask = (slug, random) => createTypeRound([getSpeciesBySlug(slug)], [], random);
    // the first random number picks the pokemon, the second one the question
    const sequence = (...values) => () => values.shift() ?? 0;

    expect(ask('gengar', sequence(0, 0)).question.id).toBe('none');
    expect(ask('gengar', sequence(0, 0)).answer.multiplier).toBe(0);
    expect(ask('gengar', sequence(0, 0.9)).question.id).toBe('strong');
    // Glumanda is not immune to anything
    for (let i = 0; i < 50; i++) expect(ask('charmander').question.id).toBe('strong');
});

test('every pokemon has a weakness to ask for', () => {
    species_list.forEach(species => expect(createTypeRound([species], [], () => 0.99).answer.multiplier).toBeGreaterThan(1));
});

test('double weaknesses and immunities carry their multiplier', () => {
    const charizard = [getSpeciesBySlug('charizard')];
    const multipliers = new Set();
    for (let i = 0; i < 100; i++) createTypeRound(charizard).options.forEach(option => multipliers.add(`${option.id} ${option.multiplier}`));

    expect(multipliers).toContain('rock 4');
    expect(multipliers).toContain('ground 0');
});
