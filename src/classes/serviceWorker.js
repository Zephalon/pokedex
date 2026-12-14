// Registers the service worker of the production build (none in development and tests)
export default function registerServiceWorker() {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(error => console.warn('Offline-Modus nicht verfügbar:', error));
    });
}
