import getFlavorText from '../../../classes/flavorText';
import { getGeneration } from '../../../classes/species';
import { HABITATS, compareWeight, formatWeight, toKilograms, toMeters } from '../../../classes/facts';
import names from '../../../data/names.json';
import HeightCompare from '../HeightCompare';
import { panelState } from './Loading';

function Fact({ label, children }) {
    return (
        <div className="fact">
            <dt>{label}</dt>
            <dd>{children}</dd>
        </div>
    );
}

// number, genus, height and weight are on the strip above: here they are put into pictures and words
export default function Info({ species, species_data, pokemon_data }) {
    const state = panelState(species_data);
    if (state) return state;

    const { text } = getFlavorText(species_data);
    const generation = getGeneration(species.id);
    const habitat = HABITATS[species_data?.habitat?.name];
    const abilities = pokemon_data?.abilities ?? [];

    return (
        <div className="info">
            <p className="flavor">{text || 'Keine Beschreibung verfügbar.'}</p>
            <div className="info-details">
                {pokemon_data && <HeightCompare species={species} meters={toMeters(pokemon_data.height)} />}
                <dl className="facts">
                    {pokemon_data && (
                        <Fact label="Gewicht">{formatWeight(toKilograms(pokemon_data.weight))} · {compareWeight(toKilograms(pokemon_data.weight))}</Fact>
                    )}
                    <Fact label="Herkunft">Generation {generation.id} · {generation.region}</Fact>
                    {habitat && <Fact label="Lebensraum">{habitat}</Fact>}
                    {abilities.length > 0 && (
                        <Fact label="Fähigkeiten">
                            {abilities.map(({ ability, is_hidden }) =>
                                (names.abilities[ability.name] ?? ability.name) + (is_hidden ? ' (versteckt)' : '')).join(', ')}
                        </Fact>
                    )}
                </dl>
            </div>
        </div>
    );
}
