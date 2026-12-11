import { Component } from 'react';
import species_list from "../data/species.json";
import PokemonList from "./PokemonList";
import { getPokemonData } from "../classes/pokemonData";

class Pokedex extends Component {
  constructor(props) {
    super(props);
    // read synchronously, so the list is not rendered empty first
    const pokemon_data = getPokemonData();
    this.state = {
      pokemon_list: this.mergePokemonData(pokemon_data),
      pokemon_data
    };
    this.getLocalstorage = this.getLocalstorage.bind(this);
  }

  componentDidMount() {
    window.addEventListener('update-localstorage', this.getLocalstorage);
  }

  componentWillUnmount() {
    window.removeEventListener('update-localstorage', this.getLocalstorage);
  }

  getLocalstorage() {
    const result = getPokemonData();

    this.setState({
      pokemon_data: result,
      pokemon_list: this.mergePokemonData(result)
    });
  }
  
  mergePokemonData(pokemon_data) {
    if (!pokemon_data) return species_list;
    return species_list.map((item, i) => Object.assign({}, item, pokemon_data[item.id]));
  }

  filterSpecies() {
    let { search_request, show_starred } = this.props;
    let { pokemon_list } = this.state;

    let result = pokemon_list;

    if (result && result.length) {
      if (show_starred) result = result.filter(pokemon => pokemon.starred);
      if (search_request) result = result.filter(pokemon => pokemon.name.toLowerCase().indexOf(search_request.toLowerCase()) > -1);
    }

    return result;
  }

  render() {
    return (
      <div id="pokedex" key={this.props.id} inert={this.props.inert}>
        <PokemonList key="pokemon-list" pokemon={this.filterSpecies()} />
      </div >
    );
  }
}

export default Pokedex;