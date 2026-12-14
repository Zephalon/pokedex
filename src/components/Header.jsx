import { useEffect, useRef, useState } from 'react';
import Logo from './Header/Logo';
import ToggleButton from './Header/ToggleButton';
import StarIcon from '../svg/star.svg?react';
import SearchIcon from '../svg/search.svg?react';

export default function Header({ filter, onFilter, inert }) {
  const [search_open, setSearchOpen] = useState(false);
  const input = useRef(null);

  // typing can start right after the search was opened
  useEffect(() => {
    if (search_open) input.current.focus();
  }, [search_open]);

  const toggleSearch = () => {
    if (search_open) onFilter({ query: '' });
    setSearchOpen(!search_open);
  };

  return (
    <div id="header" inert={inert}>
      <div className="top-bar">
        <div className="container">
          <Logo />
          <ToggleButton className="star" icon={StarIcon} label="Nur Favoriten anzeigen" active={filter.starred}
            onToggle={() => onFilter({ starred: !filter.starred })} />
          <ToggleButton className="search" icon={SearchIcon} label="Suche" active={search_open} state="aria-expanded"
            onToggle={toggleSearch} />
        </div>
      </div>
      <div id="search_bar" className={'container ' + (search_open ? 'active' : 'inactive')}>
        <input type="search" ref={input} tabIndex={search_open ? 0 : -1} aria-label="Pokémon suchen" placeholder="Name vom Pokémon …"
          value={filter.query} onChange={(event) => onFilter({ query: event.target.value })} />
      </div>
    </div>
  );
}
