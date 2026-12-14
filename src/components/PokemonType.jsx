import type_lookup from '../data/all_types.json';

export default function Type({ type, tag }) {
  return (
    <div className="pokemon-type" title={type}>
      <div className="name"><span>{type_lookup[type].name}</span></div>
      {tag && <div className="tag"><span>{tag}</span></div>}
    </div>
  );
}
