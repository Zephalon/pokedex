import { buildStages, describeEvolution, pickDetails } from './evolution';
import { compareWeight, formatHeight, toMeters } from './facts';

const load = (id) => import(`../../public/data/evolutions/${id}.json`).then(module => module.default);
const conditions = (stages) => stages.map(stage => stage.map(({ species, condition }) => `${species.name}: ${condition}`));

test('describes a level chain', async () => {
    const stages = buildStages((await load(2)).chain);
    expect(conditions(stages)).toEqual([['Glumanda: '], ['Glutexo: ab Level 16'], ['Glurak: ab Level 36']]);
});

test('builds a branched stage with readable items and conditions', async () => {
    const [base, branches] = buildStages((await load(67)).chain);
    expect(base[0].species.name).toBe('Evoli');
    expect(branches.length).toBe(8);
    expect(conditions([branches])[0]).toEqual(expect.arrayContaining(['Aquana: Wasserstein', 'Blitza: Donnerstein']));
});

test('prefers a step that does not need a special place', () => {
    const at_place = { trigger: { name: 'level-up' }, location: { name: 'mt-coronet' } };
    const with_item = { trigger: { name: 'use-item' }, item: { name: 'thunder-stone' } };
    expect(pickDetails([at_place, with_item])).toBe(with_item);
    expect(describeEvolution(with_item)).toBe('Donnerstein');
});

test('combines friendship and time of day', () => {
    expect(describeEvolution({ trigger: { name: 'level-up' }, min_happiness: 160, time_of_day: 'night' }))
        .toBe('viel Freundschaft, in der Nacht');
});

test('compares weight with things a child knows', () => {
    expect(compareWeight(0.1)).toBe('wie 1 Tafel Schokolade');
    expect(compareWeight(6)).toBe('wie 6 Milchtüten');
    expect(compareWeight(90.5)).toBe('wie 3 Kinder');
    expect(compareWeight(3999)).toBe('wie 3 Autos');
});

test('formats metric values the German way', () => {
    expect(formatHeight(toMeters(17))).toBe('1,7 m');
});
