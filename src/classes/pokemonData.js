// Shared access to the user data in localStorage, parsed once instead of once per component
const STORAGE_KEY = 'pokemon-data';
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

export function isStarred(id) {
    return Boolean(getPokemonData()[id]?.starred);
}

export function setStarred(id, starred) {
    const data = getPokemonData();
    data[id] = { ...data[id], starred };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    window.dispatchEvent(new Event(`update-starred-${id}`));
    window.dispatchEvent(new Event('update-localstorage'));
}

// pick up changes made in other tabs
window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return;
    cache = null;
    window.dispatchEvent(new Event('update-localstorage'));
});
