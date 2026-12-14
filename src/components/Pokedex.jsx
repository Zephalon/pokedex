import { useMemo } from 'react';
import Item from './PokemonList/Item';
import { getGeneration, species_list } from '../classes/species';
import { applyFilter, isFiltered } from '../classes/filter';
import { usePokemonData } from '../hooks/usePokemonData';

function groupByGeneration(pokemon) {
  const sections = new Map();
  pokemon.forEach(species => {
    const generation = getGeneration(species.id);
    if (!sections.has(generation)) sections.set(generation, []);
    sections.get(generation).push(species);
  });
  return [...sections];
}

export default function Pokedex({ filter, onReset, inert }) {
  const pokemon_data = usePokemonData();
  const { pokemon, fuzzy } = useMemo(() => applyFilter(species_list, filter, pokemon_data), [filter, pokemon_data]);
  const sections = useMemo(() => groupByGeneration(pokemon), [pokemon]);

  const reset = <button type="button" className="reset" onClick={onReset}>Alle zeigen</button>;

  return (
    <main id="pokedex" inert={inert}>
      <div id="pokemon_list">
        {isFiltered(filter) && (
          <p className="list-status container" role="status">
            {pokemon.length
              ? <>{fuzzy ? `Nichts gefunden. Meinst du ${pokemon.length > 1 ? 'eins davon' : 'dieses'}?` : `${pokemon.length} Pokémon gefunden.`} {reset}</>
              : <>Es wurde kein passendes Pokémon gefunden. {reset}</>}
          </p>
        )}
        {sections.map(([generation, members]) => (
          <section key={generation.id} className="generation" aria-labelledby={`generation-${generation.id}`}>
            <h2 id={`generation-${generation.id}`} className="generation-title">
              <span className="container">
                <span>Generation {generation.id} · {generation.region}</span>
                <span className="count">{members.length}</span>
              </span>
            </h2>
            <ul className="container">
              {members.map(species => <Item key={species.id} species={species} />)}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
