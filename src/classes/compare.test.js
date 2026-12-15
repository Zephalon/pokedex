import { CRITERIA, createCompareRound, formatValue } from './compare';
import { species_list } from './species';

const pool = species_list.slice(0, 20);
const fields = ['height', 'weight', 'hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'];
const tableOf = (valueOf) => ({ fields, values: Object.fromEntries(pool.map(species => [species.id, fields.map(() => valueOf(species))])) });

test('asks for two different pokemon, the one with the higher value is the answer', () => {
    const table = tableOf(species => species.id * 10);

    for (let i = 0; i < 50; i++) {
        const { shown, criterion, answer, options } = createCompareRound(table, pool);
        const [first, second] = options;

        expect(shown).toBe(options);
        expect(CRITERIA).toContain(criterion);
        expect(first.id).not.toBe(second.id);
        expect(answer.value).toBe(Math.max(first.value, second.value));
        expect(answer.value).toBe(answer.id * 10);
    }
});

test('never asks for a tie', () => {
    // only one pokemon differs from the others
    const table = tableOf(species => species.id === 7 ? 2 : 1);

    for (let i = 0; i < 50; i++) expect(createCompareRound(table, pool).answer.id).toBe(7);
    expect(createCompareRound(tableOf(() => 1), pool)).toBeNull();
});

test('the opponent is the closest of a few candidates', () => {
    const table = tableOf(species => 2 ** species.id);
    let apart = 0;
    for (let i = 0; i < 200; i++) {
        const [first, second] = createCompareRound(table, pool).options;
        apart += Math.abs(first.id - second.id);
    }

    // two random pokemon out of 20 are 7 ids apart on average
    expect(apart / 200).toBeLessThan(5);
});

test('prefers an opponent whose value is clearly apart', () => {
    // neighbours are 10 % apart, the pokemon two ids away 21 %, three ids away 33 %
    const table = tableOf(species => 1.1 ** species.id * 1000);

    // five candidates out of 19: at most four of them are less than three ids away
    for (let i = 0; i < 100; i++) {
        const [first, second] = createCompareRound(table, pool).options;
        expect(Math.max(first.value, second.value) / Math.min(first.value, second.value)).toBeGreaterThanOrEqual(1.25);
    }
});

test('formats values in units a child knows', () => {
    const byField = (field) => CRITERIA.find(criterion => criterion.field === field);
    expect(formatValue(byField('weight'), 905)).toBe('90,5 kg');
    expect(formatValue(byField('height'), 17)).toBe('1,7 m');
    expect(formatValue(byField('speed'), 100)).toBe('100 Initiative');
});
