import { PureComponent } from 'react';
import PokemonTitle from "../PokemonTitle";
import Star from "../Star";
import buttonProps from "../../classes/buttonProps";
import { tilt, resetTilt } from "../../classes/tilt";
import { spriteUrl, preloadArtwork } from "../../classes/assets";

// Pure: a search or star update must not re-render every card
class Item extends PureComponent {
    open = () => {
        window.location.hash = '#' + this.props.slug;
    }

    // fetch the artwork while the pointer or focus rests on the card, so it is ready on open
    preload = () => {
        preloadArtwork(this.props.id);
    }

    render() {
        let { id, name, slug, types } = this.props;

        return (
            <li className={'pokemon_list_item type-' + types.join('-')} data-id={id} {...buttonProps(this.open, name + ' öffnen')} onPointerEnter={this.preload} onFocus={this.preload} onPointerMove={tilt} onPointerLeave={resetTilt}>
                <Star id={id} focusable={false} />
                <div className="icon"><img src={spriteUrl(slug)} alt={'Icon ' + name} loading="lazy" decoding="async" width="96" height="96" /></div>
                <PokemonTitle id={id} name={name} types={types} show_id />
                <div className="shiny"></div>
            </li>
        )
    }
}

export default Item;
