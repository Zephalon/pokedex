// Favorites travel to another device as a link: ?favoriten=<ids in base 36, separated by dots>
import { getSpecies } from './species';

const PARAM = 'favoriten';

export const encodeFavorites = (ids) => [...ids].sort((a, b) => a - b).map(id => id.toString(36)).join('.');

// unknown or broken entries are dropped
export const decodeFavorites = (code) => [...new Set(code.split('.').map(part => parseInt(part, 36)))].filter(id => getSpecies(id));

export const transferUrl = (ids, location = window.location) => `${location.origin}${location.pathname}?${PARAM}=${encodeFavorites(ids)}`;

// the ids of a transfer link, null without a usable one.
// writeFilter() rebuilds the query string afterwards, which removes the parameter from the address.
export function readTransfer(search = window.location.search) {
    const code = new URLSearchParams(search).get(PARAM);
    const ids = code ? decodeFavorites(code) : [];
    return ids.length ? ids : null;
}
