import CloseButton from '../CloseButton';
import { spriteUrl } from '../../classes/assets';
import { openPokemon } from '../../classes/route';

// Below a quiz card: the card of the answer (if any), the close button and the step forward.
// Disabled, the outer buttons keep their place hidden.
export default function QuizNavigation({ card, close, next, label, disabled = false, next_ref }) {
    return (
        <nav className="pokecard_navigation quiz-navigation" aria-label="Quiz">
            {card ? (
                <button type="button" className="prev" disabled={disabled} onClick={() => openPokemon(card.slug)}>
                    <img src={spriteUrl(card.slug)} alt="" />
                    <span className="name">Karte ansehen</span>
                </button>
            ) : <span className="prev"></span>}
            <div className="center">
                <CloseButton label="Quiz beenden" onClick={close} />
            </div>
            <button type="button" className="next" ref={next_ref} disabled={disabled} onClick={next}>
                <span className="arrow" aria-hidden="true">›</span>
                <span className="name">{label}</span>
            </button>
        </nav>
    );
}
