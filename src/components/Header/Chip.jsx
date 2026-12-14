// Filter option that can be switched on and off
export default function Chip({ active, onClick, className = '', style, children }) {
  return (
    <button type="button" className={`chip ${className}`} style={style} aria-pressed={active} onClick={onClick}>
      {children}
    </button>
  );
}
