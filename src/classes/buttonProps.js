// Props that make a non-button element usable by mouse, keyboard and screen reader alike
export default function buttonProps(handler, label, extra = {}) {
    return {
        role: 'button',
        tabIndex: 0,
        'aria-label': label,
        onClick: handler,
        onKeyDown: (event) => {
            if (event.target !== event.currentTarget) return; // ignore keys of nested buttons
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            handler(event);
        },
        ...extra
    };
}
