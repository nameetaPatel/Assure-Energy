export default function SectionTitle({ kicker, title, text, light = false, align = 'center' }) {
  return (
    <div className={`title-line ${light ? 'light' : ''} ${align === 'left' ? 'left' : ''}`}>
      {kicker && <span className="eyebrow">{kicker}</span>}
      <h2>{title}</h2>
      <span className="title-bar" aria-hidden="true" />
      {text && <p>{text}</p>}
    </div>
  );
}
