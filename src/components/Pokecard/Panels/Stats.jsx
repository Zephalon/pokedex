import { panelState } from './Loading';
import HpIcon from '../../../svg/stats/hp.svg?react';
import AttackIcon from '../../../svg/stats/attack.svg?react';
import DefenseIcon from '../../../svg/stats/defense.svg?react';
import SpecialAttackIcon from '../../../svg/stats/special-attack.svg?react';
import SpecialDefenseIcon from '../../../svg/stats/special-defense.svg?react';
import SpeedIcon from '../../../svg/stats/speed.svg?react';

// in the order of the games
const STATS = [
    { id: 'hp', title: 'Kraftpunkte', icon: HpIcon },
    { id: 'attack', title: 'Angriff', icon: AttackIcon },
    { id: 'defense', title: 'Verteidigung', icon: DefenseIcon },
    { id: 'special-attack', title: 'Spezial-Angriff', icon: SpecialAttackIcon },
    { id: 'special-defense', title: 'Spezial-Verteidigung', icon: SpecialDefenseIcon },
    { id: 'speed', title: 'Initiative', icon: SpeedIcon }
];

// highest possible base stat: one fixed scale, so bars can be compared between pokemon
export const MAX_STAT = 255;

export default function Stats({ pokemon_data }) {
    const state = panelState(pokemon_data);
    if (state) return state;

    const values = Object.fromEntries((pokemon_data?.stats ?? []).map(entry => [entry.stat.name, entry.base_stat]));
    const total = Object.values(values).reduce((sum, value) => sum + value, 0);

    return (
        <div className="stats">
            <div className="strength">
                <span className="label">Gesamtstärke</span>
                <span className="value">{total || '?'}</span>
            </div>
            <ul className="substats">
                {STATS.map(({ id, title, icon: Icon }) => (
                    <li key={id} className={'stat stat-' + id}>
                        <Icon className="stat-icon" />
                        <span className="title">{title}</span>
                        <span className="bar">
                            <span className="progress" style={{ width: Math.min((values[id] ?? 0) / MAX_STAT, 1) * 100 + '%' }}></span>
                        </span>
                        <span className="value">{values[id] ?? '?'}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
