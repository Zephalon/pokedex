import { useState, useSyncExternalStore } from 'react';
import { isUpdateReady, onUpdateReady } from '../classes/serviceWorker';

// Offers to reload once a new version of the app is installed; the route survives the reload
export default function UpdateNotice({ inert }) {
    const ready = useSyncExternalStore(onUpdateReady, isUpdateReady);
    const [dismissed, setDismissed] = useState(false);

    if (!ready || dismissed) return null;

    return (
        <div className="update-notice" role="status" inert={inert}>
            <p>Der Pokédex hat ein Update!</p>
            <button type="button" className="reload" onClick={() => window.location.reload()}>Jetzt laden</button>
            <button type="button" className="later" aria-label="Später" onClick={() => setDismissed(true)}><span aria-hidden="true">✕</span></button>
        </div>
    );
}
