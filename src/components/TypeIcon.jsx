// The icon of a type, in the current text color. Drawn for this app: src/svg/types/<type>.svg
const icons = import.meta.glob('../svg/types/*.svg', { eager: true, query: '?react', import: 'default' });

export default function TypeIcon({ type }) {
    const Icon = icons[`../svg/types/${type}.svg`];
    return Icon ? <Icon className="type-icon" aria-hidden="true" /> : null;
}
