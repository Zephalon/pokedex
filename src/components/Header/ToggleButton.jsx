import IconButton from '../IconButton';

// Icon button with an on/off state, announced as pressed (default) or expanded
export default function ToggleButton({ className, active, onToggle, state = 'aria-pressed', ...props }) {
  return (
    <IconButton className={`${className} ${active ? 'active' : 'inactive'}`} onClick={onToggle} {...{ [state]: active }} {...props} />
  );
}
