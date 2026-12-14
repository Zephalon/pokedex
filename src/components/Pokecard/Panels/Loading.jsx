export default function Loading() {
    return (
        <div className="panel-loading">
            <img src="loading.png" alt="Lädt …" />
        </div>
    );
}

// the data could not be loaded, usually because the device is offline and has not seen this pokemon yet
export function Unavailable() {
    return (
        <div className="panel-loading panel-unavailable">
            <p>Das ist ohne Internet noch nicht da. Schau es dir einmal online an, dann klappt es auch offline.</p>
        </div>
    );
}

// the loading or failure state of a panel, or null once its data is there
export const panelState = (data) => data === undefined ? <Loading /> : data === null ? <Unavailable /> : null;
