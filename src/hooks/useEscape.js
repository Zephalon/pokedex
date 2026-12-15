import { useEffect } from 'react';

// calls the handler when Escape is pressed
export default function useEscape(handler) {
    useEffect(() => {
        const onKeyDown = (event) => {
            if (event.key !== 'Escape') return;
            event.preventDefault();
            handler();
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [handler]);
}
