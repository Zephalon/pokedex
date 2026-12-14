// Icon button with an on/off state, announced as pressed (default) or expanded, with an optional count
export default function ToggleButton({ className, icon: Icon, label, active, onToggle, badge = 0, controls, state = 'aria-pressed' }) {
  return (
    <button type="button" className={`option ${className} ${active ? 'active' : 'inactive'}`} aria-label={label}
      aria-controls={controls} {...{ [state]: active }} onClick={onToggle}>
      <Icon />
      {badge > 0 && <span className="badge" aria-hidden="true">{badge}</span>}
    </button>
  );
}
