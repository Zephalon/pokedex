import EvolutionItem from './EvolutionItem';
import Loading from './Loading';
import { getSpeciesBySlug } from '../../../classes/species';

// flatten the evolution tree into a list, each entry with the details of how it is reached
function flattenChain(chain, result = []) {
    if (!chain) return result;

    const species = getSpeciesBySlug(chain.species.name);
    if (species) result.push({ species, details: chain.evolution_details[0] });
    chain.evolves_to?.forEach(next => flattenChain(next, result));

    return result;
}

export default function Evolutions({ species, evolution_data }) {
    if (evolution_data === undefined) return <Loading />;

    const evolutions = flattenChain(evolution_data?.chain);

    if (evolutions.length < 2) {
        return <div className="evolutions unknown"><div>{species.name} entwickelt sich nicht.</div></div>;
    }

    return (
        <div className="evolutions">
            {evolutions.map(evolution =>
                <EvolutionItem key={evolution.species.slug} {...evolution} active={evolution.species.id === species.id} />
            )}
        </div>
    );
}
