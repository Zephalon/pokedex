// Adds jest-dom matchers like toBeInTheDocument() to Vitest
import '@testing-library/jest-dom/vitest';

// jsdom has no image decoding and no server for public/data: artwork and detail data count as unavailable
HTMLImageElement.prototype.decode ??= () => Promise.reject(new Error('no decoding in jsdom'));
globalThis.fetch = () => Promise.resolve(new Response(null, { status: 404 }));
globalThis.ResizeObserver ??= class { observe() {} disconnect() {} };
