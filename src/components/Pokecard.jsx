import { useState } from 'react';
import CardFrame from './Pokecard/Frame';
import Artwork from './Pokecard/Artwork';
import Navigation from './Pokecard/Navigation';
import { TabBar, TabPanels } from './Pokecard/Tabs';
import CryButton from './Pokecard/CryButton';
import ZoomIcon from '../svg/zoom.svg?react';
import Type from './PokemonType';
import Star from './Star';
import InfoPanel from './Pokecard/Panels/Info';
import EvolutionPanel from './Pokecard/Panels/Evolutions';
import StatsPanel from './Pokecard/Panels/Stats';
import WeaknessPanel from './Pokecard/Panels/Weaknesses';
import { formatId, getSpecies, typeClass } from '../classes/species';
import { formatHeight, formatWeight, getRank, toKilograms, toMeters } from '../classes/facts';
import getFlavorText from '../classes/flavorText';
import usePokemonDetails from '../hooks/usePokemonDetails';
import useTabs from '../hooks/useTabs';
import InfoIcon from '../svg/tabs/info.svg?react';
import EvolutionIcon from '../svg/tabs/evolution.svg?react';
import StatsIcon from '../svg/tabs/stats.svg?react';
import WeaknessIcon from '../svg/tabs/weaknesses.svg?react';

// Built like a trading card: name and KP on top, a framed artwork window, the data strip below it
// and a text box. The tabs that switch the text box sit below the card.
export default function Pokecard({ id, last_id, close, random }) {
    const [zoomed, setZoomed] = useState(false);
    const species = getSpecies(id);
    const last_species = getSpecies(last_id);
    const { species_data, pokemon_data, evolution_data } = usePokemonDetails(species);

    const tabs = [
        { id: 'info', icon: InfoIcon, label: 'Info', content: <InfoPanel species={species} species_data={species_data} pokemon_data={pokemon_data} /> },
        { id: 'evolution', icon: EvolutionIcon, label: 'Entwicklung', content: <EvolutionPanel species={species} evolution_data={evolution_data} /> },
        { id: 'stats', icon: StatsIcon, label: 'Werte', content: <StatsPanel pokemon_data={pokemon_data} /> },
        { id: 'weaknesses', icon: WeaknessIcon, label: 'Schwächen', content: <WeaknessPanel species={species} /> }
    ];
    const tabs_base = useTabs(tabs.length);
    // picking a tab brings the text box back, if the artwork is enlarged
    const tab_state = { ...tabs_base, select: (...args) => { setZoomed(false); tabs_base.select(...args); } };
    const toggleZoom = () => setZoomed(!zoomed);
    const zoom_label = zoomed ? 'Bild verkleinern' : 'Bild groß anzeigen';

    const hp = pokemon_data?.stats.find(entry => entry.stat.name === 'hp')?.base_stat;
    const rank = getRank(species_data);
    // the line below the artwork, as on a real card
    const strip = [
        'Nr. ' + formatId(species.id).slice(1),
        getFlavorText(species_data).genus,
        pokemon_data && formatHeight(toMeters(pokemon_data.height)),
        pokemon_data && formatWeight(toKilograms(pokemon_data.weight))
    ].filter(Boolean);

    const below = (
        <>
            <TabBar tabs={tabs} label={'Steckbrief von ' + species.name} state={tab_state} none={zoomed} />
            {/* Escape shrinks the enlarged artwork first, then closes the card */}
            <Navigation species={species} close={close} escape={zoomed ? toggleZoom : close} random={random} />
        </>
    );

    return (
        // zoomed: the artwork window takes the room of strip and text box
        <CardFrame label={species.name} className={zoomed ? 'zoomed' : ''} below={below} close={close}>
            {/* the new type background fades in over the previous one: remounted per pokemon */}
            <div className={'underlayer inactive ' + typeClass(last_species)}></div>
            <div key={id} className={'underlayer active ' + typeClass(species)}></div>

            <header className="card-head">
                <h2 className="card-name">{species.name}</h2>
                {hp && <div className="card-hp"><span>KP</span>{hp}</div>}
            </header>

            <div className="card-art">
                <button type="button" className="art-zoom" tabIndex={-1} aria-hidden="true" onClick={toggleZoom}>
                    <Artwork id={id} slug={species.slug} name={species.name} />
                </button>
                <div className="shiny shiny-animated"></div>
                <div className="types">
                    {species.types.map(type => <Type key={type} type={type} />)}
                </div>
                {rank && <span className="rank">{rank}</span>}
                <div className="actions">
                    <Star id={id} />
                    <CryButton id={id} label={`${species.name} rufen lassen`} />
                    <button type="button" className="zoom" aria-label={zoom_label} aria-pressed={zoomed} onClick={toggleZoom}><ZoomIcon /></button>
                </div>
            </div>

            <p className="card-strip">{strip.join(' · ')}</p>

            <TabPanels tabs={tabs} state={tab_state} hidden={zoomed} />
        </CardFrame>
    );
}
