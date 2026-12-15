import { useState } from 'react';
import Logo from './Header/Logo';
import SearchField from './Header/SearchField';
import FilterPanel from './Header/FilterPanel';
import ToggleButton from './Header/ToggleButton';
import IconButton from './IconButton';
import DiceIcon from '../svg/dice.svg?react';
import StarIcon from '../svg/star.svg?react';
import FilterIcon from '../svg/filter.svg?react';
import { countFilters } from '../classes/filter';
import { getStarredIds } from '../classes/pokemonData';
import { usePokemonData } from '../hooks/usePokemonData';

export default function Header({ filter, onFilter, onRandom, inert }) {
  const [filter_open, setFilterOpen] = useState(false);
  const starred_count = getStarredIds(usePokemonData()).length;
  const filter_count = countFilters(filter) - (filter.starred ? 1 : 0);

  return (
    <header id="header" inert={inert}>
      <div className="top-bar">
        <div className="container">
          <Logo />
          <SearchField value={filter.query} onChange={(query) => onFilter({ query })} />
          <IconButton className="dice" icon={DiceIcon} label="Zufälliges Pokémon" onClick={onRandom} />
          <ToggleButton className="star" icon={StarIcon} label="Nur Favoriten anzeigen" active={filter.starred} badge={starred_count}
            onToggle={() => onFilter({ starred: !filter.starred })} />
          <ToggleButton className="filter" icon={FilterIcon} label="Filter" active={filter_open} badge={filter_count} state="aria-expanded"
            controls="filter_panel" onToggle={() => setFilterOpen(!filter_open)} />
        </div>
      </div>
      <FilterPanel open={filter_open} filter={filter} onFilter={onFilter} />
    </header>
  );
}
