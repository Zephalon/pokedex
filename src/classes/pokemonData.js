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

export function setStarred(id, starred) {
    // a new array, so subscribers see a changed snapshot
    const data = getPokemonData().slice();
    data[id] = { ...data[id], starred };
    cache = data;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    notify();
}

// pick up changes made in other tabs
window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return;
    cache = null;
    notify();
});
