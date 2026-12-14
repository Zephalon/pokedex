import { Fragment } from 'react';
import EvolutionItem from './EvolutionItem';
import { panelState } from './Loading';
import { buildStages } from '../../../classes/evolution';

// stages side by side; a stage with many branches (like Evoli's) becomes a compact list
const COMPACT_FROM = 3;

export default function Evolutions({ species, evolution_data }) {
    const state = panelState(evolution_data);
    if (state) return state;

    const stages = buildStages(evolution_data?.chain);

    if (stages.flat().length < 2) {
        return <div className="evolutions unknown"><div>{species.name} entwickelt sich nicht.</div></div>;
    }

    return (
        <div className="evolutions">
            {stages.map((members, index) => (
                <Fragment key={index}>
                    {index > 0 && <span className="arrow" aria-hidden="true">›</span>}
                    <ol className={'stage ' + (members.length >= COMPACT_FROM ? 'compact' : '')}>
                        {members.map(member =>
                            <EvolutionItem key={member.species.id} {...member} first={index === 0} active={member.species.id === species.id} />
                        )}
                    </ol>
                </Fragment>
            ))}
        </div>
    );
}
