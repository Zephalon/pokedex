// Vite plugin: emits build/sw.js with the files of this build and a version derived from them
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const TEMPLATE = new URL('../src/serviceWorker/sw.js', import.meta.url);
const SPECIES = new URL('../src/data/species.json', import.meta.url);

// public files the app needs before anything else
const STATIC_SHELL = [
    'index.html',
    'loading.png',
    'favicon/site.webmanifest',
    'favicon/favicon-32x32.png',
    'favicon/android-chrome-192x192.png',
    'favicon/android-chrome-512x512.png',
    'favicon/apple-touch-icon.png'
];

export default function serviceWorker() {
    return {
        name: 'service-worker',
        apply: 'build',

        generateBundle(options, bundle) {
            const template = readFileSync(TEMPLATE, 'utf8');
            const shell = [...STATIC_SHELL, ...Object.keys(bundle).filter(file => !/\.(map|woff)$/.test(file))];
            const sprites = JSON.parse(readFileSync(SPECIES, 'utf8')).map(species => `pokemon_sprites/${species.slug}.png`);
            const version = createHash('sha256').update(template + shell.join() + sprites.join()).digest('hex').slice(0, 12);

            this.emitFile({
                type: 'asset',
                fileName: 'sw.js',
                source: template
                    .replace("'__VERSION__'", JSON.stringify(version))
                    .replace('__SHELL__', JSON.stringify(shell))
                    .replace('__SPRITES__', JSON.stringify(sprites))
            });
        }
    };
}
