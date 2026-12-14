import ChildIcon from '../../svg/child.svg?react';
import { spriteUrl } from '../../classes/assets';
import { CHILD, formatHeight } from '../../classes/facts';

// The pokemon next to a child, both scaled to the taller one
export default function HeightCompare({ species, meters }) {
    // sprites have empty space around the pokemon: give it a bit more height than it has
    const sprite_height = meters * 1.35;
    const tallest = Math.max(sprite_height, CHILD.height);
    // keep a tiny figure visible next to a giant
    const scale = (value) => ({ height: `${Math.max(value / tallest, 0.1) * 100}%` });

    return (
        <div className="height-compare" role="img" aria-label={`${species.name} ist ${formatHeight(meters)} groß, ein Kind etwa ${formatHeight(CHILD.height)}`}>
            <ChildIcon className="child" style={scale(CHILD.height)} />
            <img src={spriteUrl(species.slug)} alt="" style={scale(sprite_height)} />
        </div>
    );
}
