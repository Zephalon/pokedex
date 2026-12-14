// Image paths and artwork preloading, shared by list, card and evolutions
export const spriteUrl = (slug) => `pokemon_sprites/${slug}.png`;
export const artworkUrl = (id) => `pokemon_artwork/${id}.webp`;

// id -> true (decoded), false (unavailable); missing while loading
const artwork_status = new Map();
const artwork_requests = new Map();

export function preloadArtwork(id) {
    if (!artwork_requests.has(id)) {
        const img = new Image();
        img.src = artworkUrl(id);
        // decode() also resolves the bitmap, so the swap from sprite to artwork does not stutter
        const request = img.decode().then(() => true, () => false).then((ok) => {
            artwork_status.set(id, ok);
            return ok;
        });
        artwork_requests.set(id, request);
    }

    return artwork_requests.get(id);
}

export const artworkStatus = (id) => artwork_status.get(id);

export const cryUrl = (id) => `pokemon_cries/${id}.mp3`;
