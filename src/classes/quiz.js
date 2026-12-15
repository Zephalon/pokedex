// The quizzes: every round shows pokemon and offers options to choose from, one of them is the answer
export const OPTION_COUNT = 4;
// a quiz is a run of questions with a result at its end
export const QUESTION_COUNT = 10;
// no pokemon comes up twice in one run
const RECENT_COUNT = QUESTION_COUNT;
const RECORD_KEY = 'pokemon-quiz-best';

// in the order of the menu, from easy to hard; the round mark shows a glyph or the icon of a type
export const QUIZ_MODES = [
    { id: 'wer-ist-das', title: 'Wer ist das?', description: 'Erkenne das Pokémon an seinem Schatten.', glyph: '?' },
    { id: 'welcher-typ', title: 'Welcher Typ?', description: 'Feuer, Wasser oder Pflanze? Finde den Typ.', icon: 'fire' },
    { id: 'wer-hat-mehr', title: 'Wer hat mehr?', description: 'Schätze, wer schwerer, größer oder stärker ist.', glyph: '↑↓' },
    { id: 'typen-duell', title: 'Typen-Duell', description: 'Welche Attacke trifft hart, welche gar nicht?', glyph: '×2' }
];

export const getQuizMode = (id) => QUIZ_MODES.find(mode => mode.id === id);

// Fisher-Yates on a copy
export function shuffle(list, random = Math.random) {
    const result = [...list];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

export const pick = (list, random = Math.random) => list[Math.floor(random() * list.length)];

// recent: ids of the pokemon of the last rounds, they do not come up again right away
export function drawSubject(pool, recent = [], random = Math.random) {
    const fresh = pool.filter(species => !recent.includes(species.id));
    return pick(fresh.length ? fresh : pool, random);
}

// "Wer ist das?": a pokemon to guess and the names to choose from
export function createRound(pool, recent = [], random = Math.random) {
    const answer = drawSubject(pool, recent, random);
    const others = shuffle(pool.filter(species => species.id !== answer.id), random).slice(0, OPTION_COUNT - 1);

    return { shown: [answer], answer, options: shuffle([answer, ...others], random) };
}

export const rememberAnswer = (recent, id, pool_size) => [...recent, id].slice(-Math.min(RECENT_COUNT, pool_size - 1));

export const formatScore = (score) => `${score} von ${QUESTION_COUNT}`;

// the verdict on a run, by the share of correct answers: there is always a star for playing
const RATINGS = [
    { min: 1, stars: 3, text: 'Perfekt! Alles richtig!' },
    { min: 0.8, stars: 3, text: 'Spitze! Du bist ein Profi!' },
    { min: 0.5, stars: 2, text: 'Super gemacht!' },
    { min: 0.3, stars: 1, text: 'Gut gemacht!' },
    { min: 0, stars: 1, text: 'Übung macht den Meister!' }
];
export const STAR_COUNT = 3;
export const rateScore = (score) => RATINGS.find(rating => score / QUESTION_COUNT >= rating.min);

// best result of a run per quiz, kept on this device
const recordKey = (mode) => `${RECORD_KEY}-${mode}`;
export const readRecord = (mode) => Number(localStorage.getItem(recordKey(mode))) || 0;
export const writeRecord = (mode, record) => localStorage.setItem(recordKey(mode), record);
