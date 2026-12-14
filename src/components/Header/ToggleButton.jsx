// Icon button with an on/off state, announced as pressed (default) or expanded
export default function ToggleButton({ className, icon: Icon, label, active, onToggle, state = 'aria-pressed' }) {
  return (
    <button type="button" className={`option ${className} ${active ? 'active' : 'inactive'}`} aria-label={label}
      {...{ [state]: active }} onClick={onToggle}>
      <Icon />
    </button>
  );
}
