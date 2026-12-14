import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import './App.scss';
import Header from './components/Header';
import Pokedex from './components/Pokedex';
import Pokecard from './components/Pokecard';
import { closePokemon, getRequestedId } from './classes/route';
import { EMPTY_FILTER, readFilter, writeFilter } from './classes/filter';

// the mini card shares its transition name with #pokecard, so the browser morphs one into the other
function setItemTransitionName(id, name) {
  const item = document.querySelector(`.pokemon_list_item[data-id="${id}"]`);
  if (item) item.style.viewTransitionName = name;
}

export default function App() {
  const [route, setRoute] = useState(() => ({ id: getRequestedId(), last_id: false }));
  const [filter, setFilter] = useState(readFilter);
  // the hash listener is registered once and reads the latest route from here
  const route_ref = useRef(route);

  useEffect(() => {
    route_ref.current = route;
  }, [route]);

  useEffect(() => {
    const navigate = () => {
      const previous_id = route_ref.current.id;
      const requested_id = getRequestedId();
      if (requested_id === previous_id) return;

      const update = () => setRoute({ id: requested_id, last_id: previous_id });

      // animate only opening and closing a card, not switching between cards
      if (!previous_id === !requested_id || !document.startViewTransition) return update();

      if (requested_id) setItemTransitionName(requested_id, 'pokecard');

      const transition = document.startViewTransition(() => {
        flushSync(update);
        // the name must be unique: hand it over to whichever element is visible now
        setItemTransitionName(requested_id || previous_id, requested_id ? '' : 'pokecard');
      });
      transition.finished.finally(() => setItemTransitionName(requested_id || previous_id, ''));
    };

    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  // hand the focus back to the mini card of the closed pokemon (also scrolls it into view)
  useEffect(() => {
    if (route.id || !route.last_id) return;
    document.querySelector(`.pokemon_list_item[data-id="${route.last_id}"]`)?.focus();
  }, [route]);

  useEffect(() => writeFilter(filter), [filter]);

  const updateFilter = useCallback((changes) => setFilter(current => ({ ...current, ...changes })), []);
  const resetFilter = useCallback(() => setFilter(EMPTY_FILTER), []);

  const card_open = Boolean(route.id);

  return (
    <div className="app">
      <Header filter={filter} onFilter={updateFilter} inert={card_open} />
      {card_open && <Pokecard id={route.id} last_id={route.last_id} close={closePokemon} />}
      <Pokedex filter={filter} onReset={resetFilter} inert={card_open} />
    </div>
  );
}
