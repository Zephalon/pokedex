import { useMemo } from 'react';
import Type from '../../PokemonType';
import { formatMultiplier, groupWeaknesses } from '../../../classes/getMultipliers';

export default function Weaknesses({ species }) {
    const groups = useMemo(() => groupWeaknesses(species.types), [species.types]);

    return (
        <div className="weaknesses">
            <p className="intro">Attacken gegen {species.name}:</p>
            {groups.map(group => (
                <div key={group.id} className={'group group-' + group.id}>
                    <div className="group-label">{group.label}</div>
                    <div className="types">
                        {group.entries.map(({ type, multiplier }) =>
                            <Type key={type} type={type} tag={formatMultiplier(multiplier)} />
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
