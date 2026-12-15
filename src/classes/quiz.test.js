import { OPTION_COUNT, QUESTION_COUNT, createRound, rateScore, rememberAnswer, shuffle } from './quiz';
import { species_list } from './species';

const pool = species_list.slice(0, 20);

test('shuffle keeps all entries and leaves the original untouched', () => {
    const list = [1, 2, 3, 4, 5];
    expect(shuffle(list).sort()).toEqual([1, 2, 3, 4, 5]);
    expect(list).toEqual([1, 2, 3, 4, 5]);
});

test('a round offers distinct options from the pool, one of them is the answer', () => {
    for (let i = 0; i < 50; i++) {
        const { answer, options } = createRound(pool);
        expect(options).toHaveLength(OPTION_COUNT);
        expect(new Set(options).size).toBe(OPTION_COUNT);
        expect(options).toContain(answer);
        options.forEach(option => expect(pool).toContain(option));
    }
});

test('recent answers do not come up again', () => {
    const recent = pool.slice(1).map(species => species.id);
    for (let i = 0; i < 10; i++) expect(createRound(pool, recent).answer).toBe(pool[0]);
});

test('the list of recent answers never blocks the whole pool', () => {
    let recent = [];
    for (let id = 1; id <= 30; id++) recent = rememberAnswer(recent, id, 4);
    expect(recent).toEqual([28, 29, 30]);
});

test('every score of a run is rated, with at least one star', () => {
    for (let score = 0; score <= QUESTION_COUNT; score++) expect(rateScore(score).stars).toBeGreaterThanOrEqual(1);
    expect(rateScore(QUESTION_COUNT)).toMatchObject({ stars: 3, text: 'Perfekt! Alles richtig!' });
});
