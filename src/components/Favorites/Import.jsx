import TransferCard from './TransferCard';
import SpriteGrid from './SpriteGrid';
import { addStarred, getStarredIds } from '../../classes/pokemonData';
import { usePokemonData } from '../../hooks/usePokemonData';

// Asks before adding the favorites of a transfer link; nothing is replaced or removed
export default function FavoritesImport({ ids, close }) {
    const starred = getStarredIds(usePokemonData());
    const known = ids.filter(id => starred.includes(id)).length;
    const fresh = ids.length - known;

    const strip = !fresh ? 'Die hast du schon alle.' : known ? `${fresh} neue, ${known} hast du schon` : 'Alle sind neu für dich.';

    const accept = () => {
        addStarred(ids);
        close(true);
    };

    return (
        <TransferCard title="Favoriten übernehmen" count={ids.length} close={() => close(false)}
            picture={<SpriteGrid ids={ids} max={24} />} strip={strip}>
            <p>Diese Pokémon wurden dir geschickt. Sollen sie zu deinen Favoriten?</p>
            <div className="card-buttons">
                <button type="button" className="card-button" onClick={() => close(false)}>Nein, danke</button>
                <button type="button" className="card-button primary" onClick={accept} disabled={!fresh}>Übernehmen</button>
            </div>
        </TransferCard>
    );
}
