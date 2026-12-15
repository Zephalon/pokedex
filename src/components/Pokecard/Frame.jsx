import { useEffect, useRef } from 'react';
import startLight from '../../classes/light';

// The modal trading card shared by pokemon card and quiz: frame, face and foil.
// "below" is shown under the card (tabs, navigation).
export default function CardFrame({ label, className = '', children, below, close, foil = true }) {
    const container = useRef(null);
    const card = useRef(null);

    useEffect(() => {
        // move the focus into the card, the page behind it is inert
        container.current.focus();
        // the light only runs while a card is open
        return startLight(card.current);
    }, []);

    return (
        <div id="pokecard-container" ref={container} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label}>
            <div id="pokecard" ref={card}>
                <div className={'card-face ' + className}>{children}</div>
                {/* a lighter foil over the whole card, the artwork window adds its own on top */}
                {foil && <div className="shiny shiny-animated card-foil"></div>}
            </div>
            {below}
            <div className="curtain" onClick={close}></div>
        </div>
    );
}
