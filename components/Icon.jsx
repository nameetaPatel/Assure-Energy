// Line icons for services/products (stroke) and small UI icons (fill).

const LINE = {
  // 48 x 48 product icons ("a" = amber accent stroke)
  'street-lights': <><path className="a" d="M16 3h16l2 9H14z" /><path className="a" d="M21.3 3l-.6 9M26.7 3l.6 9M15 7.5h18" /><path d="M24 12v32M24 19c-3-3-11-3-15 1M24 19c3-3 11-3 15 1M5 20h8l-1.5 3h-5zM35 20h8l-1.5 3h-5zM9 25.5v1.5M39 25.5v1.5M21 44v-3h6v3M18 44h12" /></>,
  charging: <><path className="a" d="M12 2h16l2 6H10z" /><path className="a" d="M17.3 2l-.6 6M22.7 2l.6 6M11 5h18" /><path d="M20 8v3" /><rect x="11" y="11" width="18" height="29" rx="2" /><rect x="14" y="14" width="12" height="5" rx="1" /><path d="M16.5 16.5h7" /><path className="a" d="M21.5 22l-4 7h3.5l-1.5 6 5.5-8H21.5l2-5z" /><path d="M8 40h24v3H8zM29 35h3a3 3 0 0 0 3-3v-8" /><rect x="33" y="17" width="4" height="7" rx="1.5" /><path d="M34.2 17v-3M35.8 17v-3" /></>,
  fencing: <><path d="M5 12h38M5 36h38M5 20h6M37 20h6M5 28h6M37 28h6" /><circle cx="4" cy="12" r="1.2" /><circle cx="44" cy="12" r="1.2" /><circle cx="4" cy="20" r="1.2" /><circle cx="44" cy="20" r="1.2" /><circle cx="4" cy="28" r="1.2" /><circle cx="44" cy="28" r="1.2" /><circle cx="4" cy="36" r="1.2" /><circle cx="44" cy="36" r="1.2" /><rect x="11" y="16" width="26" height="16" rx="2" /><circle cx="24" cy="24" r="6" /><path className="a" d="M25 19.5l-3.5 5h3l-1.5 4 4-5.5h-3l1.5-3.5z" /></>,
  'water-heaters': <><rect x="10" y="6" width="28" height="10" rx="5" /><path className="a" d="M15.5 8.5c-1.4 1.8-2 2.9-2 3.8a2 2 0 0 0 4 0c0-.9-.6-2-2-3.8z" /><path d="M22 9h12" /><path d="M12 16l-3 24M16 16l-2 24M20 16l-1 24M24 16v24M28 16l1 24M32 16l2 24M36 16l3 24M7 40h34v3H7z" /></>,
  'water-pumps': <><path className="a" d="M4 20h16l3 8H7z" /><path className="a" d="M9.3 20l2 8M14.6 20l2 8M5.5 24h16" /><path d="M14 28v6M10 34h8M21 31h6v-10" /><circle cx="26" cy="16.5" r="3.5" /><rect x="29.5" y="12" width="10" height="9" rx="2" /><path d="M32.5 12v9M36.5 12v9M26 13V8h15v4M26 20v14M22 34h22" /><path className="a" d="M24 39c1.3-1.3 2.7-1.3 4 0s2.7 1.3 4 0 2.7-1.3 4 0 2.7 1.3 4 0" /></>,
  building: <><rect x="10" y="14" width="22" height="28" /><path className="a" d="M32 20l8-4v26h-8" /><path d="M15 20h4M23 20h4M15 27h4M23 27h4M15 34h4M23 34h4" /><path className="a" d="M10 14l11-7 11 7" /></>,
  pergola: <><path className="a" d="M6 14l18-6 18 6z" /><path d="M10 14v28M38 14v28M6 42h36" /><path d="M16 26h16v8H16z" /></>,
  patio: <><path d="M6 22l18-12 18 12" /><path className="a" d="M12 22h24l-3 6H15z" /><path d="M12 28v14M36 28v14M8 42h32" /></>,
  gazebo: <><path className="a" d="M8 20L24 8l16 12z" /><path d="M12 20v22M36 20v22M24 20v22M8 42h32" /></>,
  carport: <><path className="a" d="M6 12l36-4v6L6 18z" /><path d="M10 18v24M38 14v28" /><rect x="14" y="30" width="20" height="8" rx="3" /><circle cx="18" cy="39" r="2" /><circle cx="30" cy="39" r="2" /></>,
  // 24 x 24 service / UI line icons
  meter: <><circle cx="12" cy="12" r="8" /><path d="M12 12l4-4M7 16h10" /></>,
  chat: <><path d="M4 5h16v10H9l-5 4z" /><path d="M8 9h8M8 12h5" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M5 19l2-2" /></>,
  grid: <><rect x="3" y="4" width="18" height="14" rx="1" /><path d="M3 9h18M8 4v14M13 13h5" /></>,
  rupee: <><circle cx="12" cy="12" r="9" /><path d="M9 8h6M9 11h6M10 8c3 0 3 3 0 3l4 5" /></>,
  tools: <><path d="M3 17l5-9h8l5 9z" /><path d="M12 8v9M6 13h12" /></>,
  search: <><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5M8.5 11h5M11 8.5v5" /></>,
  shield: <><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  bolt: <path d="M13 2L5 13h6l-1 9 8-11h-6z" />,
};

const SOLID = {
  mail: <path d="M3 5h18a1 1 0 0 1 1 1v.4l-10 6.3L2 6.4V6a1 1 0 0 1 1-1zm19 3.7V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8.7l10 6.3z" />,
  phone: <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.56 3.5a1 1 0 0 1-.25 1z" />,
  pin: <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />,
  clock: <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v5.4l4 2.4-.8 1.3L11 13V7z" />,
  fb: <path d="M14 8V6.5c0-.7.2-1 1.2-1H17V2h-2.6C11.5 2 10 3.7 10 6.2V8H8v3.5h2V22h4V11.5h2.8L17.3 8z" />,
  ig: <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.5 5.7a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z" />,
  yt: <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" />,
  in: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z" />,
  x: <path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />,
  gb: <path d="M21.6 12.2c0-.7-.06-1.4-.18-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3zM12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 .95-3.4.95-2.6 0-4.8-1.75-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22zM6.4 13.9a6 6 0 0 1 0-3.8V7.5H3.1a10 10 0 0 0 0 9zM12 5.95c1.5 0 2.8.5 3.8 1.5l2.85-2.85A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.7 9.4 5.95 12 5.95z" />,
  wa: <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />,
  check: <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.3 14.5L6.5 12.3l1.4-1.4 2.8 2.8 5.4-5.4 1.4 1.4z" />,
  arrow: <path d="M13.2 5.3l6.7 6.7-6.7 6.7-1.4-1.4 4.3-4.3H4v-2h12.1l-4.3-4.3z" />,
  caret: <path d="M7 10l5 5 5-5z" />,
};

const BIG = new Set(['street-lights', 'charging', 'fencing', 'water-heaters', 'water-pumps', 'building', 'pergola', 'patio', 'gazebo', 'carport']);

export default function Icon({ name, className = '', size }) {
  if (SOLID[name]) {
    return (
      <svg className={'ic-solid ' + className} viewBox="0 0 24 24" aria-hidden="true" width={size} height={size}>
        {SOLID[name]}
      </svg>
    );
  }
  const vb = BIG.has(name) ? '0 0 48 48' : '0 0 24 24';
  return (
    <svg className={'ic-line ' + className} viewBox={vb} aria-hidden="true" width={size} height={size}>
      {LINE[name] || LINE.sun}
    </svg>
  );
}
