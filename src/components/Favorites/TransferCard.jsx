import CardFrame from '../Pokecard/Frame';
import CloseNavigation from '../Pokecard/CloseNavigation';
import useEscape from '../../hooks/useEscape';

// The card of export and import: gold background, title, count, picture window, strip and actions
export default function TransferCard({ title, count, picture, strip, children, close }) {
    useEscape(close);

    return (
        // no foil: it would lie over the QR code
        <CardFrame label={title} className="transfer" below={<CloseNavigation close={close} />} close={close} foil={false}>
            <div className="underlayer active transfer-background"></div>
            <header className="card-head">
                <h2 className="card-name">{title}</h2>
                <div className="card-hp" aria-label={`${count} Favoriten`}><span>Stück</span>{count}</div>
            </header>
            <div className="card-art">{picture}</div>
            <p className="card-strip" role="status">{strip}</p>
            <div className="transfer-body">{children}</div>
        </CardFrame>
    );
}
