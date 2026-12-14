import { useEffect } from 'react';
import { getSpecies, neighbourId } from '../../classes/species';
import { preloadArtwork, spriteUrl } from '../../classes/assets';
import { openPokemon } from '../../classes/route';
import DiceIcon from '../../svg/dice.svg?react';

function NavButton({ species, direction, label }) {
    return (
        <button type="button" className={direction} aria-label={`${label}: ${species.name}`} onClick={() => openPokemon(species.slug)}>
            <span className="arrow" aria-hidden="true">{direction === 'prev' ? '‹' : '›'}</span>
            <img src={spriteUrl(species.slug)} alt="" />
            <span className="name">{species.name}</span>
        </button>
    );
}

export default function Navigation({ species, close, escape, random }) {
    const prev = getSpecies(neighbourId(species.id, -1));
    const next = getSpecies(neighbourId(species.id, 1));

    useEffect(() => {
        [prev, next].forEach(neighbour => preloadArtwork(neighbour.id));
    }, [prev, next]);

    useEffect(() => {
        const actions = {
            Escape: escape,
            ArrowLeft: () => openPokemon(prev.slug),
            ArrowRight: () => openPokemon(next.slug)
        };

        const onKeyDown = (event) => {
            if (event.altKey || event.ctrlKey || event.metaKey || !actions[event.key]) return;
            event.preventDefault();
            actions[event.key]();
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [prev, next, escape]);

    return (
        <nav className="pokecard_navigation" aria-label="Pokémon wechseln">
            <NavButton species={prev} direction="prev" label="Vorheriges Pokémon" />
            <div className="center">
                <button type="button" className="dice" aria-label="Zufälliges Pokémon" onClick={random}><DiceIcon /></button>
                <button type="button" className="close" aria-label="Schließen" onClick={close}><span aria-hidden="true">✕</span></button>
            </div>
            <NavButton species={next} direction="next" label="Nächstes Pokémon" />
        </nav>
    );
}
