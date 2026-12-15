// "Welcher Typ?": a pokemon and four types, exactly one of them is a type of the pokemon
import type_lookup from '../data/all_types.json';
import { OPTION_COUNT, drawSubject, pick, shuffle } from './quiz';
import { TYPES } from './species';

export const typeNames = (types) => types.map(type => type_lookup[type].name).join(' und ');

export function createTypeGuessRound(pool, recent = [], random = Math.random) {
    const subject = drawSubject(pool, recent, random);
    const toOption = (type) => ({ id: type, name: type_lookup[type].name });

    // of two types only one is offered: the other one would be a second answer
    const answer = toOption(pick(subject.types, random));
    const others = shuffle(TYPES.filter(type => !subject.types.includes(type)), random).slice(0, OPTION_COUNT - 1).map(toOption);

    return { shown: [subject], answer, options: shuffle([answer, ...others], random) };
}
