import { useEffect } from 'react';
import { getSpecies, neighbourId } from '../../classes/species';
import { preloadArtwork, spriteUrl } from '../../classes/assets';
import { openPokemon } from '../../classes/route';

function NavButton({ species, direction, label }) {
    return (
        <button type="button" className={direction} aria-label={`${label}: ${species.name}`} onClick={() => openPokemon(species.slug)}>
            <span className="arrow" aria-hidden="true">{direction === 'prev' ? '‹' : '›'}</span>
            <img src={spriteUrl(species.slug)} alt="" />
            <span className="name">{species.name}</span>
        </button>
    );
}

export default function Navigation({ species, close }) {
    const prev = getSpecies(neighbourId(species.id, -1));
    const next = getSpecies(neighbourId(species.id, 1));

    useEffect(() => {
        [prev, next].forEach(neighbour => preloadArtwork(neighbour.id));
    }, [prev, next]);

    useEffect(() => {
        const actions = {
            Escape: close,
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
    }, [prev, next, close]);

    return (
        <nav className="pokecard_navigation" aria-label="Pokémon wechseln">
            <NavButton species={prev} direction="prev" label="Vorheriges Pokémon" />
            <button type="button" className="close" aria-label="Schließen" onClick={close}><span aria-hidden="true">✕</span></button>
            <NavButton species={next} direction="next" label="Nächstes Pokémon" />
        </nav>
    );
}
