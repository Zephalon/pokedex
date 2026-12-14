import { useEffect, useRef, useState } from 'react';
import SpeakerIcon from '../../svg/speaker.svg?react';
import { cryUrl } from '../../classes/assets';

// Plays the cry of the pokemon; hides itself if the file is missing (cries are not part of the repository)
export default function CryButton({ id, label }) {
    const [state, setState] = useState({ id, status: 'idle' });
    const audio = useRef(null);
    const status = state.id === id ? state.status : 'idle';

    // stop the cry when the card switches to another pokemon or closes
    useEffect(() => () => audio.current?.pause(), [id]);

    if (status === 'missing') return null;

    const play = () => {
        audio.current?.pause();
        const sound = new Audio(cryUrl(id));
        audio.current = sound;
        sound.onended = () => setState({ id, status: 'idle' });
        sound.play().then(() => setState({ id, status: 'playing' }), () => setState({ id, status: 'missing' }));
    };

    return (
        <button type="button" className={'cry ' + status} aria-label={label} onClick={play}>
            <SpeakerIcon />
        </button>
    );
}
