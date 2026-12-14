// The url hash holds the slug of the open card
import { getSpeciesBySlug } from './species';

export function openPokemon(slug) {
    window.location.hash = '#' + slug;
}

export function getRequestedId() {
    return getSpeciesBySlug(window.location.hash.substring(1))?.id ?? false;
}

export function closePokemon() {
    // replace instead of push, so "back" does not reopen the card
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
}
