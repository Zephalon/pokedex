import { useEffect, useRef, useState } from 'react';
import { artworkUrl, spriteUrl, loadImage, preloadArtwork } from '../../classes/assets';

// The artwork materializes out of the sprite: both are drawn as a mosaic that gets coarser, then finer.
// Edge lengths of the mosaic in pixels, per step
const SPRITE_STEPS = [32, 14];
const ARTWORK_STEPS = [8, 14, 24, 44, 80];
const STEP_DURATION = 60;

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function drawMosaic(canvas, image, size) {
    canvas.width = canvas.height = size;
    const scale = Math.min(size / image.naturalWidth, size / image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    canvas.getContext('2d').drawImage(image, (size - width) / 2, (size - height) / 2, width, height);
}

// Shows the (already cached) sprite right away; it stays if there is no artwork.
// The way to the artwork is always the same, whether it has to be loaded or not.
function ArtworkStage({ id, slug, name }) {
    const canvas = useRef(null);
    // 'sprite' (waiting or no artwork), 'morph' (the mosaic on the canvas), 'done' (the artwork)
    const [stage, setStage] = useState('sprite');

    useEffect(() => {
        let timer;
        let active = true;

        Promise.all([preloadArtwork(id), loadImage(spriteUrl(slug))]).then(([artwork, sprite]) => {
            if (!active || !artwork) return;
            if (reducedMotion()) return setStage('done');

            const frames = [...SPRITE_STEPS.map(size => [sprite, size]), ...ARTWORK_STEPS.map(size => [artwork, size])].filter(([image]) => image);
            const step = () => {
                if (!frames.length) return setStage('done');
                drawMosaic(canvas.current, ...frames.shift());
                timer = setTimeout(step, STEP_DURATION);
            };

            step();
            setStage('morph');
        });

        return () => {
            active = false;
            clearTimeout(timer);
        };
    }, [id, slug]);

    return (
        <div className={'artwork ' + stage}>
            {stage === 'sprite' && <img className="pixels" src={spriteUrl(slug)} alt={name} />}
            {/* already in place behind the mosaic, so it is painted when the last step ends */}
            {stage !== 'sprite' && <img src={artworkUrl(id)} alt={name} />}
            <canvas className="pixels" ref={canvas} aria-hidden="true"></canvas>
        </div>
    );
}

// remounted per pokemon: every artwork starts with its sprite
export default function Artwork(props) {
    return <ArtworkStage key={props.id} {...props} />;
}
