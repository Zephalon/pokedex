// Evolution chains as stages, and the condition of each step in words a child can read
import names from '../data/names.json';
import type_lookup from '../data/all_types.json';
import { getSpeciesBySlug } from './species';

const TIMES = { day: 'am Tag', night: 'in der Nacht', dusk: 'in der Dämmerung' };
const STATS = { 1: 'Angriff höher als Verteidigung', '-1': 'Verteidigung höher als Angriff', 0: 'Angriff gleich Verteidigung' };

const TRIGGERS = {
    'trade': 'Tausch',
    'spin': 'sich drehen',
    'shed': 'freier Platz im Team',
    'take-damage': 'Schaden einstecken',
    'recoil-damage': 'Rückstoß-Schaden einstecken',
    'three-critical-hits': 'drei Volltreffer',
    'tower-of-darkness': 'Turm der Finsternis',
    'tower-of-waters': 'Turm des Wassers',
    'gimmighoul-coins': '999 Münzen sammeln',
    'three-defeated-bisharp': 'drei Gebieter besiegen',
    'use-move': 'Attacke einsetzen',
    'agile-style-move': 'Attacke im Tempostil',
    'strong-style-move': 'Attacke im Kraftstil',
    'meltan-candies': 'Meltan-Bonbons'
};

const itemName = (item) => names.items[item.name] ?? item.name;

// several entries describe the same step for different games: prefer one that does not need a special place
export function pickDetails(list = []) {
    return list.find(details => !details.location && !details.region && !details.near_special_rock) ?? list[0];
}

export function describeEvolution(details) {
    if (!details) return '';

    const parts = [];
    const add = (condition, text) => condition && parts.push(text);
    const trigger = details.trigger.name;

    add(details.min_level, `ab Level ${details.min_level}`);
    add(trigger === 'use-item' && details.item, details.item && itemName(details.item));
    add(TRIGGERS[trigger], TRIGGERS[trigger]);
    add(details.held_item, details.held_item && `trägt ${itemName(details.held_item)}`);
    add(details.min_happiness, 'viel Freundschaft');
    add(details.min_affection, 'viel Zuneigung');
    add(details.min_beauty, 'viel Schönheit');
    add(details.known_move_type, details.known_move_type && `kennt ${type_lookup[details.known_move_type.name]?.name}-Attacke`);
    add(details.known_move, 'kennt eine bestimmte Attacke');
    add(TIMES[details.time_of_day], TIMES[details.time_of_day]);
    add(details.needs_overworld_rain, 'bei Regen');
    add(details.turn_upside_down, 'Gerät umdrehen');
    add(details.relative_physical_stats !== null && details.relative_physical_stats !== undefined, STATS[details.relative_physical_stats]);
    add(details.gender === 1, 'nur weiblich');
    add(details.gender === 2, 'nur männlich');
    add(details.party_species || details.party_type, 'mit passendem Team-Partner');
    add(details.location || details.near_special_rock, 'an einem besonderen Ort');

    return parts.length ? parts.join(', ') : 'Level-Aufstieg';
}

// the tree as stages: [[base], [first evolutions], [second evolutions]]
export function buildStages(chain) {
    const stages = [];

    const walk = (node, depth) => {
        const species = getSpeciesBySlug(node.species.name);
        if (species) {
            stages[depth] ??= [];
            stages[depth].push({ species, condition: describeEvolution(pickDetails(node.evolution_details)) });
        }
        node.evolves_to?.forEach(next => walk(next, depth + 1));
    };

    if (chain) walk(chain, 0);
    return stages.filter(Boolean);
}
