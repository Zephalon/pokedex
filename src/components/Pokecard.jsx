import { useEffect, useRef } from 'react';
import Artwork from './Pokecard/Artwork';
import Navigation from './Pokecard/Navigation';
import Tabs from './Pokecard/Tabs';
import PokemonTitle from './PokemonTitle';
import Star from './Star';
import InfoPanel from './Pokecard/Panels/Info';
import EvolutionPanel from './Pokecard/Panels/Evolutions';
import StatsPanel from './Pokecard/Panels/Stats';
import WeaknessPanel from './Pokecard/Panels/Weaknesses';
import { getSpecies } from '../classes/species';
import startLight from '../classes/light';
import usePokemonDetails from '../hooks/usePokemonDetails';
import InfoIcon from '../svg/tabs/info.svg?react';
import EvolutionIcon from '../svg/tabs/evolution.svg?react';
import StatsIcon from '../svg/tabs/stats.svg?react';
import WeaknessIcon from '../svg/tabs/weaknesses.svg?react';

const typeClass = (species) => 'type type-' + (species ? species.types.join('-') : 'normal');

export default function Pokecard({ id, last_id, close }) {
    const container = useRef(null);
    const card = useRef(null);
    const species = getSpecies(id);
    const last_species = getSpecies(last_id);
    const details = usePokemonDetails(species);

    useEffect(() => {
        // move the focus into the card, the page behind it is inert
        container.current.focus();
        // the light only runs while a card is open
        return startLight(card.current);
    }, []);

    const tabs = [
        { id: 'info', icon: InfoIcon, label: 'Info', content: <InfoPanel species={species} species_data={details.species_data} /> },
        { id: 'evolution', icon: EvolutionIcon, label: 'Entwicklung', content: <EvolutionPanel species={species} evolution_data={details.evolution_data} /> },
        { id: 'stats', icon: StatsIcon, label: 'Werte', content: <StatsPanel pokemon_data={details.pokemon_data} /> },
        { id: 'weaknesses', icon: WeaknessIcon, label: 'Schwächen', content: <WeaknessPanel species={species} /> }
    ];

    return (
        <div id="pokecard-container" ref={container} tabIndex={-1} role="dialog" aria-modal="true" aria-label={species.name}>
            <div id="pokecard" ref={card}>
                <div className="content-wrapper">
                    <div className="visual">
                        <PokemonTitle id={id} name={species.name} types={species.types} />
                        <Star id={id} />
                        <Artwork id={id} slug={species.slug} name={species.name} />
                    </div>
                    <Tabs tabs={tabs} label={'Steckbrief von ' + species.name} />
                    {/* the new type background fades in over the previous one: remounted per pokemon */}
                    <div className={'underlayer inactive ' + typeClass(last_species)}></div>
                    <div key={id} className={'underlayer active ' + typeClass(species)}></div>
                </div>
                <div className="shiny shiny-animated"></div>
            </div>
            <Navigation species={species} close={close} />
            <div className="curtain" onClick={close}></div>
        </div>
    );
}
