// Pointer-driven tilt for cards: writes CSS variables only, so React does not re-render
const MAX_ANGLE = 12;      // degrees at the card edge
const LIGHT_RANGE = 40;    // shift of the holo light in percent

const reduced_motion = window.matchMedia('(prefers-reduced-motion: reduce)');

export function tilt(event) {
    if (event.pointerType !== 'mouse' || reduced_motion.matches) return;

    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    // pointer position relative to the card, 0 … 1
    const x = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
    const y = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);

    el.style.setProperty('--tilt-x', `${(0.5 - y) * MAX_ANGLE * 2}deg`);
    el.style.setProperty('--tilt-y', `${(x - 0.5) * MAX_ANGLE * 2}deg`);
    el.style.setProperty('--posx', `${50 + (x - 0.5) * LIGHT_RANGE}%`);
    el.style.setProperty('--posy', `${50 + (y - 0.5) * LIGHT_RANGE}%`);
}

export function resetTilt(event) {
    ['--tilt-x', '--tilt-y', '--posx', '--posy'].forEach(name => event.currentTarget.style.removeProperty(name));
}
