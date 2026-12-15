import { memo } from 'react';
import PokemonTitle from '../PokemonTitle';
import Star from '../Star';
import buttonProps from '../../classes/buttonProps';
import { tilt, resetTilt } from '../../classes/tilt';
import { spriteUrl, preloadArtwork } from '../../classes/assets';
import { openPokemon } from '../../classes/route';

// Memoized: a search or star update must not re-render every card
function Item({ species }) {
  const { id, name, slug, types } = species;

  // fetch the artwork while the pointer or focus rests on the card, so it is ready on open
  const preload = () => preloadArtwork(id);

  return (
    <li className={'pokemon_list_item type-' + types.join('-')} data-id={id}
      {...buttonProps(() => openPokemon(slug), name + ' öffnen')}
      onPointerEnter={preload} onFocus={preload} onPointerMove={tilt} onPointerLeave={resetTilt}>
      <Star id={id} focusable={false} />
      <div className="icon"><img src={spriteUrl(slug)} alt="" loading="lazy" decoding="async" width="96" height="96" /></div>
      <PokemonTitle id={id} name={name} types={types} show_id compact />
      <div className="shiny"></div>
    </li>
  );
}

export default memo(Item);
