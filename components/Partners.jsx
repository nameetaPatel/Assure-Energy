import { PARTNERS } from '@/data/site';

// Endless scrolling logo carousel (pure CSS). The list is repeated so the
// strip is always wider than the screen; the animation moves it by exactly
// half its width, so the loop has no visible jump. Hover pauses it.
const COPIES = 4;

export default function Partners() {
  return (
    <div className="partners" aria-label="Our partners">
      <div className="partners-track">
        {Array.from({ length: COPIES }, (_, copy) =>
          PARTNERS.map((p) => (
            <div
              className="partner"
              key={`${copy}-${p.name}`}
              title={p.name}
              aria-hidden={copy > 0 ? 'true' : undefined}
            >
              {p.logo ? (
                <img
                  src={`/img/${p.logo}`}
                  alt={copy > 0 ? '' : p.name}
                  loading="lazy"
                  style={p.zoom ? { transform: `scale(${p.zoom})` } : undefined}
                />
              ) : (
                <span>{p.name}</span>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
