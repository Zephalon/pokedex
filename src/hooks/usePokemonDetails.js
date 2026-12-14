import useJson from './useJson';

// Detail data of a species, loaded on demand from public/data
export default function usePokemonDetails(species) {
    return {
        species_data: useJson(`/data/species/${species.slug}.json`),
        pokemon_data: useJson(`/data/pokemon/${species.pokemon}.json`),
        evolution_data: useJson(`/data/evolutions/${species.evolution_id}.json`)
    };
}
