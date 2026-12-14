import Type from './PokemonType';
import { formatId } from '../classes/species';

export default function PokemonTitle({ id, name, types, show_id }) {
  return (
    <div className="pokemon-title">
      {show_id && <div className="number">{formatId(id)}</div>}
      <div className="name">{name}</div>
      <div className="types">
        {types.map(type => <Type key={type} type={type} />)}
      </div>
    </div>
  );
}
