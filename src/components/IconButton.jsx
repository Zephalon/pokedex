// Round icon button; extra props (aria-pressed, aria-expanded …) go to the button
export default function IconButton({ className = '', icon: Icon, label, onClick, badge = 0, ...props }) {
  return (
    <button type="button" className={`option ${className}`} aria-label={label} onClick={onClick} {...props}>
      <Icon />
      {badge > 0 && <span className="badge" aria-hidden="true">{badge}</span>}
    </button>
  );
}
