import { useEffect, useState } from 'react';

// url -> request promise; url -> parsed data (null if the request failed)
const requests = new Map();
const results = new Map();

export function fetchJson(url) {
    if (!requests.has(url)) {
        const request = fetch(url, { headers: { 'Accept': 'application/json' } })
            .then(response => response.ok ? response.json() : null)
            .catch(() => null)
            .then(data => {
                results.set(url, data);
                // a failed request is tried again on the next mount, e.g. once the device is online again
                if (data === null) requests.delete(url);
                return data;
            });
        requests.set(url, request);
    }

    return requests.get(url);
}

// Cached JSON request: undefined while loading, null if it failed
export default function useJson(url) {
    const [loaded, setLoaded] = useState(null);

    useEffect(() => {
        let active = true;
        if (results.get(url) === null) results.delete(url);
        fetchJson(url).then(() => active && setLoaded(url));
        return () => { active = false; };
    }, [url]);

    // results already cached show up right away, even before the effect ran
    return loaded === url || results.has(url) ? results.get(url) : undefined;
}
