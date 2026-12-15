// "Wer hat mehr?": two pokemon and a value to compare them by, the one with the higher value is the answer
import { formatHeight, formatWeight, toKilograms, toMeters } from './facts';
import { drawSubject, shuffle } from './quiz';

// how many pokemon the opponent is picked from: the closest one makes the round a real estimate …
const CANDIDATE_COUNT = 5;
// … but not a gamble: its value is at least a quarter apart, if such a pokemon is among them
const CLEAR_DISTANCE = Math.log(1.25);

// verdict: completes "Wer …?" and "<name> …."
export const CRITERIA = [
    { field: 'weight', verdict: 'ist schwerer', format: (value) => formatWeight(toKilograms(value)) },
    { field: 'height', verdict: 'ist größer', format: (value) => formatHeight(toMeters(value)) },
    { field: 'speed', verdict: 'ist schneller', unit: 'Initiative' },
    { field: 'hp', verdict: 'hat mehr Kraftpunkte', unit: 'KP' },
    { field: 'attack', verdict: 'hat mehr Angriff', unit: 'Angriff' },
    { field: 'defense', verdict: 'hat mehr Verteidigung', unit: 'Verteidigung' }
];

export const formatValue = ({ format, unit }, value) => format ? format(value) : `${value} ${unit}`;

// table: the content of public/data/values.json
export function createCompareRound(table, pool, recent = [], random = Math.random) {
    const subject = drawSubject(pool, recent, random);
    const others = shuffle(pool.filter(species => species.id !== subject.id), random);

    for (const criterion of shuffle(CRITERIA, random)) {
        const index = table.fields.indexOf(criterion.field);
        const valueOf = (species) => table.values[species.id][index];
        const distance = (species) => Math.abs(Math.log(valueOf(species) / valueOf(subject)));

        // a tie has no answer: only pokemon with another value can be the opponent
        const candidates = others.filter(species => valueOf(species) !== valueOf(subject)).slice(0, CANDIDATE_COUNT);
        if (!candidates.length) continue;

        const clear = candidates.filter(species => distance(species) >= CLEAR_DISTANCE);
        const opponent = (clear.length ? clear : candidates).reduce((closest, species) => distance(species) < distance(closest) ? species : closest);
        const options = shuffle([subject, opponent], random).map(species => ({ ...species, value: valueOf(species) }));
        const answer = options.reduce((highest, option) => option.value > highest.value ? option : highest);

        return { shown: options, criterion, answer, options };
    }

    return null;
}
