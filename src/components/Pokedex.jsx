import { useMemo } from 'react';
import PokemonList from './PokemonList';
import { species_list } from '../classes/species';
import { usePokemonData } from '../hooks/usePokemonData';

export default function Pokedex({ filter, inert }) {
  const pokemon_data = usePokemonData();

  const pokemon = useMemo(() => {
    const query = filter.query.trim().toLowerCase();

    return species_list.filter(species =>
      (!filter.starred || pokemon_data[species.id]?.starred) &&
      (!query || species.name.toLowerCase().includes(query))
    );
  }, [filter, pokemon_data]);

  return (
    <div id="pokedex" inert={inert}>
      <PokemonList pokemon={pokemon} />
    </div>
  );
}
