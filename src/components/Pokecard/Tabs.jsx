import { useEffect, useRef, useState } from 'react';

const reduced_motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');

// Tab bar below a swipeable track: tapping a tab scrolls to its panel, swiping selects the tab.
// The track is only as high as the selected panel, the artwork above gets the rest of the card.
// The selected tab is kept when switching to the next pokemon, so values can be compared.
export default function Tabs({ tabs, label }) {
    const [active, setActive] = useState(0);
    const track = useRef(null);
    const buttons = useRef([]);
    const panels = useRef([]);

    // follow the height of the selected panel, also while its data is still loading
    useEffect(() => {
        const panel = panels.current[active];
        const observer = new ResizeObserver(() => track.current.style.height = panel.offsetHeight + 'px');
        observer.observe(panel);
        return () => observer.disconnect();
    }, [active]);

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
        const last = tabs.length - 1;
        const target = {
            ArrowLeft: Math.max(active - 1, 0),
            ArrowRight: Math.min(active + 1, last),
            Home: 0,
            End: last
        }[event.key];
        if (target === undefined) return;

        // inside the tab bar the arrow keys switch tabs, not pokemon
        event.preventDefault();
        event.stopPropagation();
        select(target, true);
    };

    return (
        <div className="pokecard-content">
            <div className="tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
                {tabs.map((tab, index) => (
                    <button key={tab.id} ref={el => buttons.current[index] = el} type="button" role="tab"
                        id={`tab-${tab.id}`} aria-controls={`panel-${tab.id}`} aria-selected={index === active}
                        tabIndex={index === active ? 0 : -1} onClick={() => select(index)}>
                        <tab.icon />
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>
            <div className="track" ref={track} onScroll={onScroll}>
                {tabs.map((tab, index) => (
                    <section key={tab.id} ref={el => panels.current[index] = el} id={`panel-${tab.id}`} className={`panel panel-${tab.id}`} role="tabpanel"
                        aria-labelledby={`tab-${tab.id}`} inert={index !== active}>
                        {tab.content}
                    </section>
                ))}
            </div>
        </div>
    );
}
