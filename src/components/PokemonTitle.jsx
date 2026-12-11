import { Component } from 'react';
import Type from "./PokemonType";

class PokemonTitle extends Component {
    render() {
        let { id, name, types, show_id } = this.props;

        return (
            <div className="pokemon-title">
                {show_id ? <div className="number">#{String(id).padStart(3, '0')}</div> : ''}
                <div className="name">{name}</div>
                <div className="types">
                    {types.map((type) =>
                        <Type key={name + type} unique={name} type={type} />
                    )}
                </div>
            </div>
        )
    }
}

export default PokemonTitle;
