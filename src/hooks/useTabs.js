import { useRef, useState } from 'react';

const reduced_motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');

// State shared by a tab bar and its swipeable track of panels (see components/Pokecard/Tabs.jsx):
// tapping a tab scrolls to its panel, swiping selects the tab.
export default function useTabs(count) {
    const [active, setActive] = useState(0);
    const track = useRef(null);
    const buttons = useRef([]);

    const select = (index, focus = false) => {
        setActive(index);
        if (focus) buttons.current[index].focus();
        track.current.scrollTo({
            left: index * track.current.clientWidth,
            behavior: reduced_motion?.matches ? 'auto' : 'smooth'
        });
    };

    const onScroll = () => {
        const index = Math.round(track.current.scrollLeft / track.current.clientWidth);
        if (index !== active) setActive(index);
    };

    const onKeyDown = (event) => {
        const target = {
            ArrowLeft: Math.max(active - 1, 0),
            ArrowRight: Math.min(active + 1, count - 1),
            Home: 0,
            End: count - 1
        }[event.key];
        if (target === undefined) return;

        // inside the tab bar the arrow keys switch tabs, not pokemon
        event.preventDefault();
        event.stopPropagation();
        select(target, true);
    };

    return { active, track, buttons, select, onScroll, onKeyDown };
}
