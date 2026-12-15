import CloseButton from '../CloseButton';

// The navigation below a card that can only be closed
export default function CloseNavigation({ label, close }) {
    return (
        <nav className="pokecard_navigation only-close" aria-label="Dialog">
            <div className="center"><CloseButton label={label} onClick={close} /></div>
        </nav>
    );
}
