import { Component } from 'react';
import species_list from "../../data/species.json";
import buttonProps from "../../classes/buttonProps";
import { preloadArtwork } from "../../classes/assets";

class Navigation extends Component {
    constructor(props) {
        super(props);
        this.state = {};
        this.handleKey = this.handleKey.bind(this);
    }

    componentDidMount() {
        window.addEventListener('keydown', this.handleKey);
        this.preloadNeighbours();
    }

    componentDidUpdate(prev_props) {
        if (prev_props.current_species.id !== this.props.current_species.id) this.preloadNeighbours();
    }

    preloadNeighbours() {
        const { id } = this.props.current_species;
        [this.getPrevSpeciesId(id), this.getNextSpeciesId(id)].forEach(preloadArtwork);
    }

    componentWillUnmount() {
        window.removeEventListener('keydown', this.handleKey);
    }

    handleKey(event) {
        if (event.altKey || event.ctrlKey || event.metaKey) return;

        const actions = {
            Escape: this.props.close,
            ArrowLeft: () => this.gotoPrevCard(),
            ArrowRight: () => this.gotoNextCard()
        };

        if (!actions[event.key]) return;
        event.preventDefault();
        actions[event.key]();
    }

    getPrevSpeciesId(id) {
        let new_id = id - 1;
        return new_id < 1 ? species_list.length : new_id;
    }

    getNextSpeciesId(id) {
        let new_id = id + 1;
        return new_id > species_list.length ? 1 : new_id;
    }

    getSpeciesById(id) {
        let species = species_list.filter(pokemon => pokemon.id === id);

        return species.length ? species[0].slug : false;
    }

    gotoPrevCard() {
        this.open(this.getSpeciesById(this.getPrevSpeciesId(this.props.current_species.id)));

    }

    gotoNextCard() {
        this.open(this.getSpeciesById(this.getNextSpeciesId(this.props.current_species.id)));
    }

    open(slug) {

        window.location.hash = '#' + slug;
    }

    render() {
        let { current_species, close } = this.props;

        return (
            <div className="pokecard_navigation">
                <div className="prev" {...buttonProps(this.gotoPrevCard.bind(this), 'Vorheriges Pokémon')}><span className="icon">⇠ #{this.getPrevSpeciesId(current_species.id)}</span></div>
                <div className="close" {...buttonProps(close, 'Schließen')}><span className="icon">✕</span></div>
                <div className="next" {...buttonProps(this.gotoNextCard.bind(this), 'Nächstes Pokémon')}><span className="icon">#{this.getNextSpeciesId(current_species.id)} ⇢</span></div>
            </div>
        )
    }
}

export default Navigation;