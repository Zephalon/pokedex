import SearchIcon from '../../svg/search.svg?react';

export default function SearchField({ value, onChange }) {
  return (
    <div className="search-field">
      <SearchIcon className="search-icon" />
      <input type="search" value={value} onChange={(event) => onChange(event.target.value)}
        aria-label="Pokémon suchen" placeholder="Name oder Nummer …" enterKeyHint="search" />
      {value && <button type="button" className="clear" aria-label="Suche leeren" onClick={() => onChange('')}>✕</button>}
    </div>
  );
}
