// Red ✕ button that closes a card, the quiz or a dialog
export default function CloseButton({ label = 'Schließen', onClick }) {
    return (
        <button type="button" className="close" aria-label={label} onClick={onClick}><span aria-hidden="true">✕</span></button>
    );
}
