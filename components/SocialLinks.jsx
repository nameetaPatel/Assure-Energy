import Icon from './Icon';
import { SITE } from '@/data/site';

// Social media icons. Used in the top bar, the mobile menu and the footer.
// Links open in a new tab; edit the list in data/site.js (SITE.social).
export default function SocialLinks({ className = '' }) {
  return (
    <div className={className} aria-label="Social media">
      {SITE.social.map((s) => (
        <a
          key={s.key}
          href={s.url}
          className={`s-${s.key}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${s.label} (opens in a new tab)`}
          title={s.label}
        >
          <Icon name={s.key} />
        </a>
      ))}
    </div>
  );
}
