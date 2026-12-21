import Link from 'next/link';
import Icon from './Icon';

export function ServiceCard({ s }) {
  return (
    <Link className="svc" href={`/services/${s.slug}`}>
      <div className="pic">
        <img src={`/img/${s.img}.jpg`} alt="" loading="lazy" />
      </div>
      <span className="ico"><Icon name={s.icon} /></span>
      <div className="body">
        <h3>{s.title}</h3>
        <p>{s.short}</p>
        <span className="more">Read more →</span>
      </div>
    </Link>
  );
}

// Solar products show their icon; solar structures show a photo.
export function ProductCard({ p }) {
  if (p.group === 'structure') {
    return (
      <Link className="pcard photo" href={`/products/${p.slug}`}>
        <img src={`/img/${p.img}.jpg`} alt="" loading="lazy" />
        <div className="body">
          <h3>{p.title}</h3>
          <p>{p.short}</p>
          <span className="more">View details →</span>
        </div>
      </Link>
    );
  }
  return (
    <Link className="pcard" href={`/products/${p.slug}`}>
      <span className="ring"><Icon name={p.icon} /></span>
      <h3>{p.title}</h3>
      <p>{p.short}</p>
      <span className="more">View details →</span>
    </Link>
  );
}

export function PostCard({ p }) {
  return (
    <Link className="ncard" href={`/blogs/${p.slug}`}>
      <img src={`/img/${p.img}.jpg`} alt="" loading="lazy" />
      <span className="date">{p.tag}</span>
      <h3>{p.title}</h3>
      <p>{p.summary}</p>
      <span className="more">Read article →</span>
    </Link>
  );
}
