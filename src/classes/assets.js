// Image paths and artwork preloading, shared by list, card and evolutions
export const spriteUrl = (slug) => `pokemon_sprites/${slug}.png`;
export const artworkUrl = (id) => `pokemon_artwork/${id}.webp`;

// resolves with the decoded image, or null if it is unavailable
export function loadImage(url) {
    const img = new Image();
    img.src = url;
    // decode() also resolves the bitmap, so showing the image does not stutter
    return img.decode().then(() => img, () => null);
}

// id -> request; the decoded image stays in the cache of the browser
const artwork_requests = new Map();

export function preloadArtwork(id) {
    if (!artwork_requests.has(id)) artwork_requests.set(id, loadImage(artworkUrl(id)));
    return artwork_requests.get(id);
}

export const cryUrl = (id) => `pokemon_cries/${id}.mp3`;
