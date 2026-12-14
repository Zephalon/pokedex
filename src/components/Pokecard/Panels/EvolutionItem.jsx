import { spriteUrl } from '../../../classes/assets';
import { openPokemon } from '../../../classes/route';

export default function EvolutionItem({ species, condition, first, active }) {
    return (
        <li className={'evolution ' + (active ? 'active' : '')}>
            <button type="button" onClick={() => openPokemon(species.slug)} aria-current={active || undefined}
                aria-label={first ? species.name : `${species.name}: ${condition}`}>
                <span className={'icon type type-' + species.types.join('-')}>
                    <img src={spriteUrl(species.slug)} alt="" loading="lazy" />
                </span>
                <span className="text">
                    <span className="name">{species.name}</span>
                    {!first && <span className="condition">{condition}</span>}
                </span>
            </button>
        </li>
    );
}
