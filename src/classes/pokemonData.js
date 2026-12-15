// User data in localStorage (favorites), shared as an external store for useSyncExternalStore
const STORAGE_KEY = 'pokemon-data';
const listeners = new Set();
let cache = null;

export function getPokemonData() {
    if (cache === null) {
        try {
            cache = JSON.parse(window.localStorage.getItem(STORAGE_KEY)) ?? [];
        } catch {
            cache = [];
        }
    }

    return cache;
}

export function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

const notify = () => listeners.forEach(listener => listener());

export function isStarred(id) {
    return Boolean(getPokemonData()[id]?.starred);
}

export const getStarredIds = (data = getPokemonData()) => data.flatMap((entry, id) => entry?.starred ? [id] : []);

function updateStarred(ids, starred) {
    // a new array, so subscribers see a changed snapshot
    const data = getPokemonData().slice();
    ids.forEach(id => data[id] = { ...data[id], starred });
    cache = data;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    notify();
}

export const setStarred = (id, starred) => updateStarred([id], starred);

export const addStarred = (ids) => updateStarred(ids, true);

// pick up changes made in other tabs
window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return;
    cache = null;
    notify();
});
