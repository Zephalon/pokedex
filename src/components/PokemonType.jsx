import TypeIcon from './TypeIcon';
import type_lookup from '../data/all_types.json';

// The tag of a type: icon and name, with an optional value (tag).
// compact: only the icon, for the small cards of the list
export default function Type({ type, tag, compact }) {
  const { name } = type_lookup[type];

  return (
    <div className={'pokemon-type' + (compact ? ' compact' : '')} data-type={type} title={name}>
      <div className="name"><TypeIcon type={type} /><span>{name}</span></div>
      {tag && <div className="tag"><span>{tag}</span></div>}
    </div>
  );
}
