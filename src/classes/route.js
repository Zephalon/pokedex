// The url hash holds the slug of the open card or the name of an overlay
import { getSpeciesBySlug } from './species';

export function openPokemon(slug) {
    window.location.hash = '#' + slug;
}

export function getRequestedId() {
    return getSpeciesBySlug(window.location.hash.substring(1))?.id ?? false;
}

// overlays without a pokemon of their own; a quiz adds its name: "quiz/typen-duell"
const OVERLAYS = ['quiz', 'favoriten'];

export function openOverlay(name) {
    window.location.hash = '#' + name;
}

export function getOverlay() {
    const name = window.location.hash.substring(1);
    return OVERLAYS.includes(name.split('/')[0]) ? name : null;
}

// closes the card or the overlay
export function closePokemon() {
    // replace instead of push, so "back" does not reopen the card
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
}
