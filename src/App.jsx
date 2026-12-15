import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import './App.scss';
import Header from './components/Header';
import Pokedex from './components/Pokedex';
import Pokecard from './components/Pokecard';
import Quiz from './components/Quiz';
import QuizStartButton from './components/Quiz/StartButton';
import UpdateNotice from './components/UpdateNotice';
import FavoritesExport from './components/Favorites/Export';
import FavoritesImport from './components/Favorites/Import';
import { closePokemon, getOverlay, getRequestedId, openOverlay, openPokemon } from './classes/route';
import { readTransfer } from './classes/transfer';
import { OPTION_COUNT } from './classes/quiz';
import { EMPTY_FILTER, applyFilter, readFilter, writeFilter } from './classes/filter';
import { species_list } from './classes/species';
import { usePokemonData } from './hooks/usePokemonData';

// the mini card shares its transition name with #pokecard, so the browser morphs one into the other
function setItemTransitionName(id, name) {
  const item = document.querySelector(`.pokemon_list_item[data-id="${id}"]`);
  if (item) item.style.viewTransitionName = name;
}

export default function App() {
  const [route, setRoute] = useState(() => ({ id: getRequestedId(), last_id: false, overlay: getOverlay() }))
  // favorites sent by a transfer link, waiting for a yes or no
  const [incoming, setIncoming] = useState(readTransfer);
  const [filter, setFilter] = useState(readFilter);
  // the hash listener is registered once and reads the latest route from here
  const route_ref = useRef(route);

  useEffect(() => {
    route_ref.current = route;
  }, [route]);

  useEffect(() => {
    const navigate = () => {
      const { id: previous_id, overlay: previous_overlay } = route_ref.current;
      const requested_id = getRequestedId();
      const overlay = getOverlay();
      if (requested_id === previous_id && overlay === previous_overlay) return;

      const update = () => setRoute({ id: requested_id, last_id: previous_id, overlay });

      // animate only opening and closing a card from the list, not switching between cards or overlays
      if (!previous_id === !requested_id || overlay || previous_overlay || !document.startViewTransition) return update();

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

  const pokemon_data = usePokemonData();
  const result = useMemo(() => applyFilter(species_list, filter, pokemon_data), [filter, pokemon_data]);

  // a random pokemon from the filtered list (or from all, if nothing matches), never the open one
  const openRandom = useCallback(() => {
    const pool = (result.pokemon.length ? result.pokemon : species_list).filter(species => species.id !== route_ref.current.id);
    if (pool.length) openPokemon(pool[Math.floor(Math.random() * pool.length)].slug);
  }, [result]);

  // the quiz asks for the filtered pokemon, as long as there are enough of them to choose from
  const quiz_pool = result.pokemon.length >= OPTION_COUNT ? result.pokemon : species_list;
  const card_open = Boolean(route.id);
  // "quiz/typen-duell": the overlay and the quiz picked in its menu
  const [overlay, quiz_mode] = route.overlay?.split('/') ?? [];
  const overlay_open = card_open || Boolean(route.overlay || incoming);

  // after taking over the favorites, show them
  const closeImport = useCallback((added) => {
    setIncoming(null);
    if (added) updateFilter({ starred: true });
  }, [updateFilter]);
  const openQuiz = useCallback(() => openOverlay('quiz'), []);
  const openTransfer = useCallback(() => openOverlay('favoriten'), []);

  return (
    <div className="app">
      <Header filter={filter} onFilter={updateFilter} onRandom={openRandom} inert={overlay_open} />
      {/* one overlay at a time: the question about incoming favorites comes first */}
      {incoming ? <FavoritesImport ids={incoming} close={closeImport} /> : <>
        {card_open && <Pokecard id={route.id} last_id={route.last_id} close={closePokemon} random={openRandom} />}
        {overlay === 'quiz' && <Quiz mode={quiz_mode} pool={quiz_pool} close={closePokemon} />}
        {overlay === 'favoriten' && <FavoritesExport close={closePokemon} />}
      </>}
      <Pokedex filter={filter} result={result} onReset={resetFilter} onTransfer={openTransfer} inert={overlay_open} />
      <QuizStartButton onClick={openQuiz} inert={overlay_open} />
      <UpdateNotice inert={overlay_open} />
    </div>
  );
}
