import all_types from '../data/all_types.json';

const SEVERITIES = {
    no_damage: 0,
    half_damage: 0.5,
    double_damage: 2
};

export default function getMultipliers(types) {
    let multipliers = {
        defense: {},
        attack: {}
    };

    types.forEach((type) => {
        const damage_relations = all_types[type].damage_relations;

        // set defense and attack
        for (const attr_id of Object.keys(multipliers)) {
            let dmg_source = attr_id === 'defense' ? 'from' : 'to';

            // setup: everything to 1
            for (const at_id of Object.keys(all_types)) {
                if (multipliers[attr_id][at_id] === undefined) multipliers[attr_id][at_id] = 1;
            }

            // select severities
            for (const [severity, multiplier] of Object.entries(SEVERITIES)) {
                damage_relations[`${severity}_${dmg_source}`].forEach((dr_type) => {
                    multipliers[attr_id][dr_type.name] = multipliers[attr_id][dr_type.name] * multiplier;
                });
            }
        }
    });

    return multipliers;
}

// Attack types against a pokemon, in groups a child can read: very effective, barely effective, no effect
export const WEAKNESS_GROUPS = [
    { id: 'strong', label: 'Sehr gefährlich', matches: (multiplier) => multiplier > 1 },
    { id: 'weak', label: 'Kaum Wirkung', matches: (multiplier) => multiplier > 0 && multiplier < 1 },
    { id: 'none', label: 'Wirkt gar nicht', matches: (multiplier) => multiplier === 0 }
];

export function groupWeaknesses(types) {
    const entries = Object.entries(getMultipliers(types).defense)
        .map(([type, multiplier]) => ({ type, multiplier }))
        .sort((a, b) => b.multiplier - a.multiplier);

    return WEAKNESS_GROUPS
        .map(group => ({ ...group, entries: entries.filter(entry => group.matches(entry.multiplier)) }))
        .filter(group => group.entries.length);
}

const FRACTIONS = { 0.5: '½', 0.25: '¼' };
export const formatMultiplier = (multiplier) => '×' + (FRACTIONS[multiplier] ?? multiplier);
