// "Typen-Duell": a pokemon to attack and the types of four attacks: one of them is very effective, or the only one without effect
import type_lookup from '../data/all_types.json';
import getMultipliers, { WEAKNESS_GROUPS } from './getMultipliers';
import { OPTION_COUNT, drawSubject, pick, shuffle } from './quiz';
import { TYPES } from './species';

// the kinds of questions; matches(multiplier) tells the answer from the other attacks
const group = (id) => WEAKNESS_GROUPS.find(entry => entry.id === id);
export const QUESTIONS = [
    { id: 'strong', ask: 'Welche Attacke ist sehr effektiv?', verdict: 'ist sehr effektiv', matches: group('strong').matches },
    { id: 'none', ask: 'Welche Attacke wirkt gar nicht?', verdict: 'wirkt gar nicht', matches: group('none').matches }
];
const [STRONG, NONE] = QUESTIONS;

// how often a pokemon that is immune to an attack is asked for it
const NONE_CHANCE = 0.5;

export function createTypeRound(pool, recent = [], random = Math.random) {
    const subject = drawSubject(pool, recent, random);
    const defense = getMultipliers(subject.types).defense;
    const options = TYPES.map(type => ({ id: type, name: type_lookup[type].name, multiplier: defense[type] }));

    // every combination of types has a weakness, but only some have an immunity
    const immune = options.some(option => NONE.matches(option.multiplier));
    const question = immune && random() < NONE_CHANCE ? NONE : STRONG;

    // far more than three types are not the answer
    const answer = pick(options.filter(option => question.matches(option.multiplier)), random);
    const others = shuffle(options.filter(option => !question.matches(option.multiplier)), random).slice(0, OPTION_COUNT - 1);

    return { shown: [subject], question, answer, options: shuffle([answer, ...others], random) };
}
