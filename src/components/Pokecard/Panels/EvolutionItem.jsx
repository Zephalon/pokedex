import { spriteUrl } from '../../../classes/assets';
import buttonProps from '../../../classes/buttonProps';
import { openPokemon } from '../../../classes/route';

const TRIGGER_SYMBOLS = {
    'trade': '↹',
    'use-item': '◆'
};

function getTrigger(details) {
    if (!details) return false;
    if (details.trigger.name === 'level-up' && details.min_level) return 'LV' + details.min_level;

    return TRIGGER_SYMBOLS[details.trigger.name] ?? '★';
}

export default function EvolutionItem({ species, details, active }) {
    const trigger = getTrigger(details);

    return (
        <div className={'evolution ' + (active ? 'active' : '')}
            {...buttonProps(() => openPokemon(species.slug), species.name + ' öffnen', { 'aria-current': active || undefined })}>
            <div className="evolution-inner">
                {trigger && <div className="trigger"><span>{trigger}</span></div>}
                <div className="icon">
                    <img src={spriteUrl(species.slug)} alt="" loading="lazy" />
                    <div className={'icon-background type type-' + species.types.join('-')}></div>
                </div>
                <div className="name">
                    <span>{species.name}</span>
                </div>
            </div>
        </div>
    );
}
