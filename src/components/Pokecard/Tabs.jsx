// Tab bar and panels are separate components, so the bar can sit outside the card.
// Both take the state of hooks/useTabs. The selected tab is kept when switching to the
// next pokemon, so values can be compared.

// none: no tab is shown as selected (the panels are hidden)
export function TabBar({ tabs, label, state, none = false }) {
    const { active, buttons, select, onKeyDown } = state;

    return (
        <div className="pokecard-tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
            {tabs.map((tab, index) => (
                <button key={tab.id} ref={el => { buttons.current[index] = el; }} type="button" role="tab"
                    id={`tab-${tab.id}`} aria-controls={`panel-${tab.id}`} aria-selected={index === active && !none}
                    tabIndex={index === active ? 0 : -1} onClick={() => select(index)}>
                    <tab.icon />
                    <span>{tab.label}</span>
                </button>
            ))}
        </div>
    );
}

export function TabPanels({ tabs, state, hidden = false }) {
    const { active, track, onScroll } = state;

    return (
        <div className="card-body" ref={track} onScroll={onScroll} inert={hidden}>
            {tabs.map((tab, index) => (
                <section key={tab.id} id={`panel-${tab.id}`} className={`panel panel-${tab.id}`} role="tabpanel"
                    aria-labelledby={`tab-${tab.id}`} inert={index !== active}>
                    {tab.content}
                </section>
            ))}
        </div>
    );
}
