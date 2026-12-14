import Icon from '../svg/star.svg?react';
import buttonProps from '../classes/buttonProps';
import { setStarred } from '../classes/pokemonData';
import { useStarred } from '../hooks/usePokemonData';

export default function Star({ id, focusable = true }) {
  const starred = useStarred(id);

  const toggle = (event) => {
    event.stopPropagation(); // do not open the card below
    setStarred(id, !starred);
  };

  return (
    <div className={'star ' + (starred ? 'starred' : '')} {...buttonProps(toggle, 'Favorit', {
      'aria-pressed': starred,
      tabIndex: focusable ? 0 : -1
    })}>
      <Icon />
    </div>
  );
}
