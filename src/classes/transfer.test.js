import { decodeFavorites, encodeFavorites, readTransfer, transferUrl } from './transfer';

test('favorites survive the round trip, sorted and short', () => {
    expect(encodeFavorites([150, 6, 25])).toBe('6.p.46');
    expect(decodeFavorites('6.p.46')).toEqual([6, 25, 150]);
});

test('unknown, broken and repeated entries are dropped', () => {
    expect(decodeFavorites('6.6.zzzz.!.p')).toEqual([6, 25]);
});

test('reads the link, ignores addresses without favorites', () => {
    expect(readTransfer('?favoriten=6.p&typ=fire')).toEqual([6, 25]);
    expect(readTransfer('?favoriten=')).toBeNull();
    expect(readTransfer('?typ=fire')).toBeNull();
});

test('builds the link from the current address', () => {
    expect(transferUrl([25, 6], { origin: 'https://example.org', pathname: '/' })).toBe('https://example.org/?favoriten=6.p');
});
