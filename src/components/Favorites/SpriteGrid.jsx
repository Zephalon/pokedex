import { getSpecies } from '../../classes/species';
import { spriteUrl } from '../../classes/assets';

// The sprites of some pokemon, the rest summed up as "+n"
export default function SpriteGrid({ ids, max }) {
    const shown = ids.length > max ? ids.slice(0, max - 1) : ids;
    const rest = ids.length - shown.length;

    return (
        <ul className="sprite-grid">
            {shown.map(id => {
                const species = getSpecies(id);
                return <li key={id}><img src={spriteUrl(species.slug)} alt={species.name} title={species.name} /></li>;
            })}
            {rest > 0 && <li className="rest" aria-label={`und ${rest} weitere`}>+{rest}</li>}
        </ul>
    );
}
