import { useEffect, useState } from 'react';
import { artworkUrl, spriteUrl, preloadArtwork, artworkStatus } from '../../classes/assets';

// Shows the (already cached) sprite right away and swaps in the artwork once it is decoded
export default function Artwork({ id, slug, name }) {
    const [, setLoaded] = useState(null);

    useEffect(() => {
        let active = true;
        preloadArtwork(id).then(() => active && setLoaded(id));
        return () => { active = false; };
    }, [id]);

    const status = artworkStatus(id);
    const show_artwork = status === true;

    return (
        <div className={'artwork ' + (status === undefined ? 'loading' : 'loaded') + (show_artwork ? '' : ' sprite')}>
            <img src={show_artwork ? artworkUrl(id) : spriteUrl(slug)} alt={name} />
        </div>
    );
}
