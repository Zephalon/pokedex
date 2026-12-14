// "Wer ist das?": one round is a pokemon to guess and the names to choose from
export const OPTION_COUNT = 4;
const RECENT_COUNT = 10;
const RECORD_KEY = 'pokemon-quiz-record';

// Fisher-Yates on a copy
export function shuffle(list, random = Math.random) {
    const result = [...list];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

// recent: ids of the last answers, they do not come up again right away
export function createRound(pool, recent = [], random = Math.random) {
    const fresh = pool.filter(species => !recent.includes(species.id));
    const [answer] = shuffle(fresh.length ? fresh : pool, random);
    const others = shuffle(pool.filter(species => species.id !== answer.id), random).slice(0, OPTION_COUNT - 1);

    return { answer, options: shuffle([answer, ...others], random) };
}

export const rememberAnswer = (recent, id, pool_size) => [...recent, id].slice(-Math.min(RECENT_COUNT, pool_size - 1));

// longest streak of correct answers, kept on this device
export const readRecord = () => Number(localStorage.getItem(RECORD_KEY)) || 0;
export const writeRecord = (record) => localStorage.setItem(RECORD_KEY, record);
