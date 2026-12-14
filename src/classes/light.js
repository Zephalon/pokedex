// Holo light and card rotation that follow the pointer or the device tilt.
// Writes CSS variables on the card only, so React does not re-render.
const VARIATION = 20;      // shift of the holo light in percent
const MAX_ANGLE = 30;      // tilt from the neutral pose that reaches the edge
const ADAPT = 0.01;        // how fast the neutral pose follows the way the device is held

const clamp = (num, min, max) => Math.min(Math.max(num, min), max);
const reduced_motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');

export default function startLight(card) {
    const mouse = { x: 0.5, y: 0.5 };
    const light = { x: 50, y: 50 };
    let device = null;
    let base = null;
    let frame;

    const onMouseMove = (event) => {
        mouse.x = event.clientX / window.innerWidth;
        mouse.y = event.clientY / window.innerHeight;
    };

    const onOrientation = ({ beta, gamma }) => {
        if (beta === null || gamma === null || isNaN(beta) || isNaN(gamma)) return;

        // map device axes to screen axes: beta and gamma swap in landscape
        const angle = window.screen.orientation?.angle ?? window.orientation ?? 0;
        const tilt = {
            0:   { x: gamma,  y: beta },
            90:  { x: beta,   y: -gamma },
            180: { x: -gamma, y: -beta },
            270: { x: -beta,  y: gamma },
        }[(angle + 360) % 360] ?? { x: gamma, y: beta };

        // beta rests around 30–60° while holding a phone, not at 0°: measure tilt relative to a
        // slowly following neutral pose, otherwise the vertical axis sticks at its limit
        if (!base || Math.abs(tilt.x - base.x) > 90 || Math.abs(tilt.y - base.y) > 90) {
            base = { ...tilt };
        } else {
            ['x', 'y'].forEach(d => base[d] += (tilt[d] - base[d]) * ADAPT);
        }

        device = {};
        ['x', 'y'].forEach(d => {
            const delta = clamp(tilt[d] - base[d], -MAX_ANGLE, MAX_ANGLE);
            device[d] = (delta + MAX_ANGLE) / (MAX_ANGLE * 2);
        });
    };

    // the neutral pose differs per screen orientation: calibrate again after rotating
    const onRotate = () => base = null;

    const update = () => {
        // both sources are normalized to 0 … 1
        const source = device ?? mouse;

        ['x', 'y'].forEach(d => {
            const target = (50 - VARIATION * 0.5) + source[d] * VARIATION;
            if (Math.abs(light[d] - target) <= 0.25) return;

            light[d] += (target - light[d]) * 0.1;
            card.style.setProperty(`--pos${d}`, `${light[d]}%`);
            // the card only turns sideways; tilting it up and down made the text hard to read
            if (d === 'x' && !reduced_motion?.matches) card.style.setProperty('--rx', `${(light.x - 50) * 0.1}deg`);
        });

        frame = requestAnimationFrame(update);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('deviceorientation', onOrientation, true);
    window.addEventListener('orientationchange', onRotate);
    frame = requestAnimationFrame(update);

    return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('deviceorientation', onOrientation, true);
        window.removeEventListener('orientationchange', onRotate);
    };
}
