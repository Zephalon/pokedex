import Item from './PokemonList/Item';

export default function PokemonList({ pokemon }) {
  return (
    <div id="pokemon_list">
      <ul className="container">
        {pokemon.length
          ? pokemon.map(species => <Item key={species.id} species={species} />)
          : <li className="pokemon-list-empty">Es wurde kein passendes Pokémon gefunden.</li>}
      </ul>
    </div>
  );
}
