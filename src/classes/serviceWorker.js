// Registers the service worker of the production build (none in development and tests)
// and tells the app when a new version has taken over.

// an open tab or an installed app may run for days: look for a new version this often, and whenever it comes back into view
const UPDATE_INTERVAL = 60 * 60 * 1000;

// the new service worker activates right away (see sw.js) and removes the files of the old version:
// the running page should be reloaded, but only when it suits the user (a quiz may be running)
let update_ready = false;
const listeners = new Set();

export const isUpdateReady = () => update_ready;

export function onUpdateReady(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

function announceUpdate() {
    update_ready = true;
    listeners.forEach(listener => listener());
}

export default function registerServiceWorker() {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

    // on the first visit the service worker takes control as well: that is no update
    const controlled = Boolean(navigator.serviceWorker.controller);
    navigator.serviceWorker.addEventListener('controllerchange', () => controlled && announceUpdate());

    window.addEventListener('load', async () => {
        try {
            const registration = await navigator.serviceWorker.register('sw.js');
            const check = () => registration.update().catch(() => null);

            setInterval(check, UPDATE_INTERVAL);
            document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && check());
        } catch (error) {
            console.warn('Offline-Modus nicht verfügbar:', error);
        }
    });
}
