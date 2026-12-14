import getFlavorText from '../../../classes/flavorText';
import { formatId } from '../../../classes/species';
import Loading from './Loading';

export default function Info({ species, species_data }) {
    if (species_data === undefined) return <Loading />;

    const { genus, text } = getFlavorText(species_data);

    return (
        <div className="info">
            <div className="info-head">
                <span className="pid">{formatId(species.id)}</span>
                {genus && <strong className="genus">{genus}</strong>}
            </div>
            <p className="flavor">{text || 'Keine Beschreibung verfügbar.'}</p>
        </div>
    );
}
