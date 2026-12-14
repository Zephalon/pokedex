import Chip from './Chip';
import type_lookup from '../../data/all_types.json';
import { GENERATIONS, species_list } from '../../classes/species';
import { countFilters, toggle } from '../../classes/filter';

// only the types that pokemon actually have, in the order they first appear in the dex
const TYPES = [...new Set(species_list.flatMap(species => species.types))];

export default function FilterPanel({ open, filter, onFilter }) {
  const filter_count = countFilters(filter) - (filter.starred ? 1 : 0);

  return (
    <div id="filter_panel" className={'filter-panel ' + (open ? 'active' : 'inactive')} inert={!open}>
      <div className="container">
        <fieldset>
          <legend>Typ</legend>
          <div className="chips">
            {TYPES.map(type => (
              <Chip key={type} className="chip-type" style={{ '--chip-color': `var(--type-${type})` }}
                active={filter.types.includes(type)} onClick={() => onFilter({ types: toggle(filter.types, type) })}>
                {type_lookup[type].name}
              </Chip>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Generation</legend>
          <div className="chips">
            {GENERATIONS.map(({ id, region }) => (
              <Chip key={id} active={filter.generations.includes(id)} onClick={() => onFilter({ generations: toggle(filter.generations, id) })}>
                <strong>{id}</strong> {region}
              </Chip>
            ))}
          </div>
        </fieldset>
        {filter_count > 0 && (
          <button type="button" className="reset" onClick={() => onFilter({ types: [], generations: [] })}>Filter zurücksetzen</button>
        )}
      </div>
    </div>
  );
}
