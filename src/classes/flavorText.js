// Genus and description of a species in the given language, from the newest game that has one
export default function getFlavorText(species_data, language = 'de') {
    const inLanguage = (entries) => (entries ?? []).filter(entry => entry.language.name === language);

    const genus = inLanguage(species_data?.genera)[0]?.genus ?? '';
    // entries are ordered from old to new games: older ones write "POKéMON" and wrap lines by hand
    const text = inLanguage(species_data?.flavor_text_entries).at(-1)?.flavor_text
        .replace(/\s+/g, ' ')
        .replace(/POKéMON/g, 'Pokémon')
        .trim() ?? '';

    return { genus, text };
}
