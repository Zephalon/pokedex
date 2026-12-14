// Search by name (German or English), by number, and tolerant of typos

export const normalize = (text) => text.toLowerCase()
    .replace(/ß/g, 'ss')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/g, '');

export function levenshtein(a, b) {
    let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
        const current = [i];
        for (let j = 1; j <= b.length; j++) {
            current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        }
        previous = current;
    }
    return previous[b.length];
}

const names = (species) => [normalize(species.name), normalize(species.slug)];

// "25", "#025" and "025" all find number 25
export const parseNumber = (query) => /^#?\d+$/.test(query.trim()) ? parseInt(query.trim().replace('#', ''), 10) : null;

export function matchesExactly(species, query) {
    const number = parseNumber(query);
    if (number !== null) return species.id === number;

    const needle = normalize(query);
    return names(species).some(name => name.includes(needle));
}

// close to the start of a name: allows one typo, two in longer words ("Pikatchu" finds Pikachu)
export function matchesFuzzy(species, query) {
    const needle = normalize(query);
    if (needle.length < 4 || parseNumber(query) !== null) return false;

    const allowed = needle.length >= 7 ? 2 : 1;
    return names(species).some(name =>
        [-1, 0, 1].some(delta => levenshtein(needle, name.slice(0, needle.length + delta)) <= allowed)
    );
}
