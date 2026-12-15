import { useState } from 'react';
import TransferCard from './TransferCard';
import QrCode from './QrCode';
import SpriteGrid from './SpriteGrid';
import StarIcon from '../../svg/star.svg?react';
import { getStarredIds } from '../../classes/pokemonData';
import { transferUrl } from '../../classes/transfer';
import { usePokemonData } from '../../hooks/usePokemonData';

const can_share = typeof navigator !== 'undefined' && Boolean(navigator.share);
const COPY_LABELS = { idle: 'Link kopieren', copied: 'Link kopiert ✓', failed: 'Kopieren ging nicht' };

// Shows the favorites as QR code and link, to open them on another device
export default function FavoritesExport({ close }) {
    const ids = getStarredIds(usePokemonData());
    const url = transferUrl(ids);
    const [copy, setCopy] = useState('idle');

    // cancelling the share sheet is not an error
    const share = () => navigator.share({ title: 'Meine Pokédex-Favoriten', url }).catch(() => null);
    const copyLink = () => navigator.clipboard.writeText(url).then(() => setCopy('copied'), () => setCopy('failed'));

    if (!ids.length) {
        return (
            <TransferCard title="Favoriten übertragen" count={0} close={close}
                picture={<StarIcon className="transfer-star" aria-hidden="true" />} strip="Noch keine Favoriten">
                <p>Tippe bei einem Pokémon auf den Stern. Dann kannst du deine Favoriten hier auf ein anderes Gerät mitnehmen.</p>
            </TransferCard>
        );
    }

    return (
        <TransferCard title="Favoriten übertragen" count={ids.length} close={close}
            picture={<QrCode text={url} label="QR-Code mit dem Link zu deinen Favoriten" />}
            strip="Mit der Kamera des anderen Geräts scannen">
            <SpriteGrid ids={ids} max={8} />
            <div className="card-buttons">
                <button type="button" className="card-button" onClick={copyLink}>{COPY_LABELS[copy]}</button>
                {can_share && <button type="button" className="card-button primary" onClick={share}>Link teilen</button>}
            </div>
        </TransferCard>
    );
}
